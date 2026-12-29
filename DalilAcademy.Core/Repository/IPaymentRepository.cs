using DalilAcademy.Core.Entities;

namespace DalilAcademy.Core.Interfaces;

public interface IPaymentRepository
{
    Task<Payment?> GetByIdAsync(int id);
    Task<Payment?> GetByTransactionIdAsync(string transactionId);
    Task<IEnumerable<Payment>> GetByUserIdAsync(int userId);
    Task<Payment> AddAsync(Payment payment);
    Task UpdateAsync(Payment payment);
}