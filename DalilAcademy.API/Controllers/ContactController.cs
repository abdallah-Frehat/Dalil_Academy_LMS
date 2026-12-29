using DalilAcademy.Core.DTOs;
using DalilAcademy.Core.Entities;
using DalilAcademy.Core.Service;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace DalilAcademy.API.Controllers;

[Route("api/[controller]")]
[ApiController]
public class ContactController(IContactService contactService) : ControllerBase
{
    [HttpPost]
    [AllowAnonymous]
    public async Task<IActionResult> Create(CreateContactMessageDto dto)
    {
        await contactService.CreateAsync(dto);
        return NoContent();
    }

    [HttpGet("paged")]
    [Authorize(Roles = Roles.Admin)]
    public async Task<ActionResult<PageResult<ContactMessageDto>>> GetPaged(
        [FromQuery] int page = 1, [FromQuery] int pageSize = 10)
    {
        return Ok(await contactService.GetPagedAsync(Math.Max(page, 1), Math.Clamp(pageSize, 1, 50)));
    }
}
