using DalilAcademy.Core.DTOs;

namespace DalilAcademy.Core.Service;

public interface IReportService
{
    Task<ReportSummaryDto> GetSummaryAsync();
}
