using DalilAcademy.Core.DTOs;

namespace DalilAcademy.Core.Service;

public interface IContactService
{
    Task CreateAsync(CreateContactMessageDto dto);
    Task<PageResult<ContactMessageDto>> GetPagedAsync(int page, int pageSize);
}
