# Dalil Academy API

The backend of the Dalil Academy LMS: an ASP.NET Core 10 Web API with PostgreSQL, JWT login and PayPal checkout.
The Angular frontend lives in its own project, `Dalil_Academy_LMS`.

## Structure

| Project | Contains |
| --- | --- |
| `DalilAcademy.Core` | Entities, DTOs, interfaces, validators |
| `DalilAcademy.Infra` | EF Core context, migrations, repositories, services, PayPal gateway |
| `DalilAcademy.API` | Controllers, error handling, startup |

## Requirements

- .NET 10 SDK
- PostgreSQL
- EF Core tools: `dotnet tool install --global dotnet-ef`
- A PayPal Developer sandbox account (optional, see [Checkout without PayPal](#checkout-without-paypal))

## Setup

Run every command from the solution folder (the one that contains `DalilAcademy.slnx`).

### 1. Settings

`appsettings.json` is not in the repository, so a fresh clone gets its settings from user secrets:

```powershell
dotnet user-secrets set "ConnectionStrings:DefaultConnection" "Host=localhost;Port=5432;Database=DalilAcademyDb;Username=postgres;Password=YOUR_DB_PASSWORD" --project DalilAcademy.API
dotnet user-secrets set "Jwt:Key" "A_RANDOM_SECRET_OF_AT_LEAST_32_CHARACTERS" --project DalilAcademy.API
dotnet user-secrets set "Jwt:Issuer" "DalilAcademyAPI" --project DalilAcademy.API
dotnet user-secrets set "Jwt:Audience" "DalilAcademyClient" --project DalilAcademy.API
dotnet user-secrets set "Jwt:ExpiresInHours" "5" --project DalilAcademy.API
dotnet user-secrets set "PayPal:BaseUrl" "https://api-m.sandbox.paypal.com" --project DalilAcademy.API
dotnet user-secrets set "PayPal:ClientId" "YOUR_SANDBOX_CLIENT_ID" --project DalilAcademy.API
dotnet user-secrets set "PayPal:Secret" "YOUR_SANDBOX_SECRET" --project DalilAcademy.API
dotnet user-secrets set "ExchangeRate:BaseUrl" "https://v6.exchangerate-api.com/v6/" --project DalilAcademy.API
dotnet user-secrets set "ExchangeRate:ApiKey" "YOUR_EXCHANGERATE_API_KEY" --project DalilAcademy.API
```

| Optional setting | Default | Purpose |
| --- | --- | --- |
| `Frontend:BaseUrl` | `http://localhost:4200` | The address PayPal returns to, and the allowed CORS origin outside Development (Development accepts any localhost port) |
| `PayPal:UseFakeGateway` | `false` | Skips PayPal, in Development only |

### 2. Database

Stop the API first, then:

```powershell
dotnet ef database update --project DalilAcademy.Infra --startup-project DalilAcademy.API
```

An empty database also gets sample data and an admin account, `admin@dalil.com` with the password `Admin@123`.
That password is for development only. Before you create a real database, choose another one in the same terminal:

```powershell
$env:DALIL_ADMIN_PASSWORD = "A_STRONG_PASSWORD"
```

It has no effect on an admin account that already exists.

### 3. Run

Start the `https` profile in Visual Studio, or:

```powershell
dotnet run --project DalilAcademy.API --launch-profile https
```

The API runs on `https://localhost:7012`, and Swagger opens at that same address.
Then start the frontend with `npm start` and open `http://localhost:4200`.

## Checkout

All prices are in US dollars. The server reads the price from the database; the client only sends the course id.

1. `POST /api/Payments/create-order` with `{ "courseId": 1 }` returns `paypalOrderId` and `approvalUrl`.
2. The frontend sends the student to `approvalUrl` to approve the payment on PayPal.
3. PayPal returns to `{Frontend:BaseUrl}/checkout/return?token=ORDER_ID`.
4. `POST /api/Payments/capture-order` with `{ "paypalOrderId": "ORDER_ID" }` takes the payment. When PayPal confirms it,
   the payment becomes `Completed` and the enrollment becomes `Active`.

Free courses skip PayPal: step 1 enrolls the student at once and `approvalUrl` is `null`.

- Enrollment status: `Pending`, `Active`, `Completed`, `Cancelled`
- Payment status: `Pending`, `Completed`, `Failed`

### Checkout without PayPal

```powershell
dotnet user-secrets set "PayPal:UseFakeGateway" "true" --project DalilAcademy.API
```

Every payment then succeeds without contacting PayPal. The setting is ignored outside Development.

## Endpoints

Send the token as `Authorization: Bearer <token>`. Lists named `paged` accept `page` and `pageSize` (up to 50).

| Method | Path | Access |
| --- | --- | --- |
| POST | `/api/Auth/register` (always creates a Student) | Public |
| POST | `/api/Auth/login` | Public |
| GET | `/api/Courses`, `/api/Courses/{id}` | Public |
| GET | `/api/Courses/paged?search=&minPrice=&maxPrice=&category=` (`FS`, `QA` or `Data`) | Public |
| GET | `/api/Courses/{id}/instructor` | Logged in |
| POST, PUT, DELETE | `/api/Courses`, `/api/Courses/{id}` | Admin |
| POST | `/api/Courses/upload-image` (JPG, PNG, GIF or WebP, up to 2 MB) | Admin |
| GET | `/api/Instructors`, `/api/Instructors/{id}` | Public |
| POST, PUT, DELETE | `/api/Instructors`, `/api/Instructors/{id}` | Admin |
| GET | `/api/Students/me` | Logged in |
| GET, POST, PUT, DELETE | the rest of `/api/Students` | Admin |
| GET | `/api/Enrollments/me` | Logged in |
| GET | `/api/Enrollments/{id}`, `/api/Enrollments/{id}/payments` | Owner or Admin |
| GET, POST, PUT, DELETE | the rest of `/api/Enrollments` | Admin |
| POST | `/api/Payments/create-order`, `/api/Payments/capture-order` | Student |
| POST | `/api/Contact` | Public |
| GET | `/api/Contact/paged` | Admin |
| GET | `/api/Reports/summary` | Admin |
| POST | `/api/Currency/convert` | Public |

Common error codes: `400` invalid data, `401` not logged in or wrong password, `403` not allowed, `404` not found,
`409` conflict (for example, already enrolled), `503` PayPal unavailable.

## Before deploying

- Set `Frontend:BaseUrl` to the real site address.
- Use live PayPal credentials and `PayPal:BaseUrl` = `https://api-m.paypal.com`.
- Set `DALIL_ADMIN_PASSWORD` before creating the database.
- User secrets work in Development only; use environment variables on the server, for example `Jwt__Key`.
