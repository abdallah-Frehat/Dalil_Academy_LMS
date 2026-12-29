using DalilAcademy.Core.Exceptions;
using System.Net.Http.Headers;
using System.Text;
using System.Text.Json;
using DalilAcademy.Core.Interfaces;
using Microsoft.Extensions.Configuration;

namespace DalilAcademy.Infra.Services;

public class PayPalPaymentGateway : IPaymentGateway
{
    private readonly HttpClient _httpClient;
    private readonly IConfiguration _configuration;

    public PayPalPaymentGateway(HttpClient httpClient, IConfiguration configuration)
    {
        _httpClient = httpClient;
        _configuration = configuration;

        var baseUrl = _configuration["PayPal:BaseUrl"] ?? "https://api-m.sandbox.paypal.com";
        _httpClient.BaseAddress = new Uri(baseUrl);
    }

    private async Task<string> GetAccessTokenAsync()
    {
        var clientId = _configuration["PayPal:ClientId"];
        var secret = _configuration["PayPal:Secret"];

        var authToken = Encoding.ASCII.GetBytes($"{clientId}:{secret}");
        _httpClient.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue
            ("Basic", Convert.ToBase64String(authToken));

        var requestBody = new StringContent("grant_type=client_credentials",
            Encoding.UTF8, "application/x-www-form-urlencoded");
        var response = await _httpClient.PostAsync("/v1/oauth2/token", requestBody);

        if (!response.IsSuccessStatusCode)
        {
            throw new PaymentGatewayException("Failed to authenticate with PayPal.");
        }

        var jsonResponse = await response.Content.ReadAsStringAsync();
        using var doc = JsonDocument.Parse(jsonResponse);
        return doc.RootElement.GetProperty("access_token")
            .GetString() ?? throw new Exception("PayPal Access Token is null.");
    }

    public async Task<PaymentOrder> CreateOrderAsync(decimal amountUsd, string currency, string referenceId)
    {
        var accessToken = await GetAccessTokenAsync();
        _httpClient.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", accessToken);

        var frontendUrl = (_configuration["Frontend:BaseUrl"] ?? "http://localhost:4200").TrimEnd('/');

        var orderPayload = new
        {
            intent = "CAPTURE",
            application_context = new
            {
                brand_name = "Dalil Academy",
                user_action = "PAY_NOW",
                shipping_preference = "NO_SHIPPING",
                return_url = $"{frontendUrl}/checkout/return",
                cancel_url = $"{frontendUrl}/cart?cancelled=1"
            },
            purchase_units = new[]
            {
                new
                {
                    reference_id = referenceId,
                    amount = new
                    {
                        currency_code = currency,
                        value = amountUsd.ToString("F2", System.Globalization.CultureInfo.InvariantCulture)
                    }
                }
            }
        };

        var content = new StringContent(JsonSerializer.Serialize(orderPayload), Encoding.UTF8, "application/json");
        var response = await _httpClient.PostAsync("/v2/checkout/orders", content);

        if (!response.IsSuccessStatusCode)
        {
            throw new PaymentGatewayException("Failed to create the PayPal order.");
        }

        var jsonResponse = await response.Content.ReadAsStringAsync();
        using var doc = JsonDocument.Parse(jsonResponse);
        var id = doc.RootElement.GetProperty("id").GetString()
            ?? throw new PaymentGatewayException("PayPal order ID is missing.");
        var approvalUrl = doc.RootElement.GetProperty("links").EnumerateArray()
            .Where(l => l.GetProperty("rel").GetString() == "approve")
            .Select(l => l.GetProperty("href").GetString())
            .FirstOrDefault()
            ?? throw new PaymentGatewayException("PayPal approval link is missing.");

        return new PaymentOrder(id, approvalUrl);
    }

    public async Task<bool> CaptureOrderAsync(string paypalOrderId)
    {
        var accessToken = await GetAccessTokenAsync();
        _httpClient.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", accessToken);

        var content = new StringContent("", Encoding.UTF8, "application/json");
        var response = await _httpClient.PostAsync($"/v2/checkout/orders/{paypalOrderId}/capture", content);

        if (!response.IsSuccessStatusCode)
        {
            return false;
        }

        var jsonResponse = await response.Content.ReadAsStringAsync();
        using var doc = JsonDocument.Parse(jsonResponse);
        var status = doc.RootElement.GetProperty("status").GetString();

        return status == "COMPLETED";
    }
}