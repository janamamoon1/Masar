using Masar.Application;
using Masar.Domain;
using Microsoft.EntityFrameworkCore;

namespace Masar.Infrastructure.Persistence;

internal static class SchedulingQueries
{
    internal static IQueryable<Route> AvailableRoutes(this AppDbContext db) =>
        db.Routes.Where(r => r.IsActive && db.Universities.Any(u => u.Id == r.UniversityId && u.IsActive) &&
            db.RouteStops.Count(s => s.RouteId == r.Id) >= 2 &&
            db.RouteStops.Any(s => s.RouteId == r.Id && s.Stop.UniversityId == r.UniversityId &&
                !db.RouteStops.Any(other => other.RouteId == r.Id &&
                    (r.Direction == Direction.Outbound ? other.StopOrder > s.StopOrder : other.StopOrder < s.StopOrder))) &&
            !db.RouteStops.Any(s => s.RouteId == r.Id && db.RouteStops.Any(other => other.RouteId == r.Id &&
                other.StopOrder > s.StopOrder && other.ArrivalOffsetMinutes < s.ArrivalOffsetMinutes)) &&
            !db.RouteStops.Any(s => s.RouteId == r.Id && (!s.Stop.IsActive ||
                !db.Cities.Any(c => c.Id == s.Stop.CityId && c.IsActive) ||
                (s.Stop.UniversityId != null && !db.Universities.Any(u => u.Id == s.Stop.UniversityId && u.IsActive)))));

    internal static void ValidatePage(int page, int pageSize)
    {
        if (page < 1 || pageSize is < 1 or > 100 || (long)(page - 1) * pageSize > int.MaxValue)
            throw new RuleException("InvalidPagination", ErrorKind.Invalid);
    }

    internal static async Task<Page<T>> ReadPage<T>(this IQueryable<T> query, int page, int pageSize, CancellationToken ct)
    {
        ValidatePage(page, pageSize);
        var items = await query.Skip((page - 1) * pageSize).Take(pageSize + 1).ToListAsync(ct);
        var more = items.Count > pageSize;
        if (more) items.RemoveAt(pageSize);
        return new Page<T>(items, page, pageSize, more);
    }
}
