using DalilAcademy.Core.DTOs;
using DalilAcademy.Core.Entities;
using DalilAcademy.Core.Service;
using DalilAcademy.Infra.Data;
using Microsoft.EntityFrameworkCore;

namespace DalilAcademy.Infra.Service;

public class ContactService(AppDbContext db) : IContactService
{
    public async Task CreateAsync(CreateContactMessageDto dto)
    {
        db.ContactMessages.Add(new ContactMessage
        {
            Name = dto.Name.Trim(),
            Email = dto.Email.Trim(),
            PhoneNumber = dto.PhoneNumber.Trim(),
            Subject = dto.Subject.Trim(),
            Message = dto.Message.Trim()
        });
        await db.SaveChangesAsync();
    }

    public async Task<PageResult<ContactMessageDto>> GetPagedAsync(int page, int pageSize)
    {
        var count = await db.ContactMessages.CountAsync();
        var items = await db.ContactMessages
            .OrderByDescending(m => m.CreatedAt)
            .Skip((page - 1) * pageSize)
            .Take(pageSize)
            .Select(m => new ContactMessageDto(m.Id, m.Name, m.Email, m.PhoneNumber,
                m.Subject, m.Message, m.CreatedAt))
            .ToListAsync();
        return new PageResult<ContactMessageDto>(items, page, pageSize, count);
    }
}
