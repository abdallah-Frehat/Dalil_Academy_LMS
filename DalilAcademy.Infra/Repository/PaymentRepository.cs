using DalilAcademy.Core.Entities;
using DalilAcademy.Core.Exceptions;
using DalilAcademy.Core.Interfaces;
using DalilAcademy.Infra.Data;
using Microsoft.EntityFrameworkCore;
using Npgsql;

namespace DalilAcademy.Infra.Repository;

public class PaymentRepository(AppDbContext db) : IPaymentRepository
{
    public async Task<Payment?> GetByIdAsync(int id)
    {
        return await db.Payments
            .Include(p => p.User)
            .Include(p => p.Course)
            .FirstOrDefaultAsync(p => p.Id == id);
    }

    public async Task<Payment?> GetByTransactionIdAsync(string payPalOrderId)
    {
        return await db.Payments
            .Include(p => p.User)
            .Include(p => p.Course)
            .FirstOrDefaultAsync(p => p.PayPalOrderId == payPalOrderId);
    }

    public async Task<IEnumerable<Payment>> GetByUserIdAsync(int userId)
    {
        return await db.Payments
            .Where(p => p.UserId == userId)
            .Include(p => p.Course)
            .ToListAsync();
    }

    public async Task<Payment> AddAsync(Payment payment)
    {
        try
        {
            db.Payments.Add(payment);
            await db.SaveChangesAsync();
            return payment;
        }
        catch (DbUpdateException ex) when (ex.InnerException is PostgresException { SqlState: "23505" })
        {
            throw new ConflictException("A payment with this PayPal Order ID already exists.");
        }
    }

    public async Task UpdateAsync(Payment payment)
    {
        db.Payments.Update(payment);
        await db.SaveChangesAsync();
    }
}