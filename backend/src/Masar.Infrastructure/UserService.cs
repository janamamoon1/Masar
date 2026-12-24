using System.ComponentModel.DataAnnotations;
using Masar.Application;
using Masar.Domain;
using Masar.Infrastructure.Persistence;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Npgsql;

namespace Masar.Infrastructure;

public sealed class UserService(AppDbContext db, UserManager<IdentityUser<int>> users,
    RoleManager<IdentityRole<int>> roles, TimeProvider clock)
{
    public async Task<StudentProfileView> Register(RegisterStudentRequest request, CancellationToken ct)
    {
        var name = ValidateName(request.FullName);
        var email = ValidateEmail(request.Email);
        var phone = ValidatePhone(request.PhoneNumber);
        ValidatePassword(request.Password);
        await using var tx = await db.Database.BeginTransactionAsync(ct);
        var university = await db.Universities.FromSql(
            $"""SELECT * FROM "Universities" WHERE "Id" = {request.UniversityId} FOR SHARE""")
            .AsNoTracking().SingleOrDefaultAsync(ct);
        if (university == null || !university.IsActive)
            throw new RuleException("InvalidUniversity", ErrorKind.Invalid);

        var user = await CreateAccount(email, phone, request.Password, MasarRoles.Student, ct);
        var student = new Student { UserId = user.Id, UniversityId = university.Id, FullName = name };
        db.Students.Add(student);
        await db.SaveChangesAsync(ct);
        await tx.CommitAsync(ct);
        return new(student.Id, user.Id, name, email, phone, university.Id);
    }

    public async Task<StudentProfileView> Profile(int userId, CancellationToken ct) =>
        await (from student in db.Students.AsNoTracking()
               join user in db.Users.AsNoTracking() on student.UserId equals user.Id
               where user.Id == userId
               select new StudentProfileView(student.Id, user.Id, student.FullName, user.Email,
                   user.PhoneNumber, student.UniversityId)).SingleOrDefaultAsync(ct)
        ?? throw new RuleException("StudentRequired", ErrorKind.Forbidden);

    public async Task<StudentProfileView> UpdateProfile(int userId, UpdateStudentProfileRequest request, CancellationToken ct)
    {
        var name = ValidateName(request.FullName);
        var phone = ValidatePhone(request.PhoneNumber);
        await using var tx = await db.Database.BeginTransactionAsync(ct);
        // Match the student-first lock used by ticketing.
        var student = await db.Students.FromSql(
            $"""SELECT * FROM "Students" WHERE "UserId" = {userId} FOR NO KEY UPDATE""")
            .SingleOrDefaultAsync(ct) ?? throw new RuleException("StudentRequired", ErrorKind.Forbidden);
        var user = await LockUser(userId, ct);
        if (!db.Entry(user).Property<bool>("IsActive").CurrentValue)
            throw new RuleException("AccountInactive", ErrorKind.Forbidden);
        if (user.PhoneNumber != phone)
            Check(await users.SetPhoneNumberAsync(user, phone));
        student.FullName = name;
        await db.SaveChangesAsync(ct);
        await tx.CommitAsync(ct);
        return new(student.Id, user.Id, name, user.Email, user.PhoneNumber, student.UniversityId);
    }

    public async Task<Page<UserView>> List(string? search, string? role, bool? isActive, int page, int pageSize,
        CancellationToken ct)
    {
        if (role != null && !MasarRoles.IsKnown(role))
            throw new RuleException("InvalidRole", ErrorKind.Invalid);
        var query = db.Users.AsNoTracking();
        if (isActive.HasValue)
            query = query.Where(u => EF.Property<bool>(u, "IsActive") == isActive.Value);
        if (role != null)
            query = query.Where(u => db.UserRoles.Any(ur => ur.UserId == u.Id &&
                db.Roles.Any(r => r.Id == ur.RoleId && r.Name == role)));
        if (!string.IsNullOrWhiteSpace(search))
        {
            if (search.Length > 256 || search.Contains('\0'))
                throw new RuleException("InvalidSearch", ErrorKind.Invalid);
            var pattern = "%" + search.Trim().Replace("!", "!!").Replace("%", "!%").Replace("_", "!_") + "%";
            query = query.Where(u => EF.Functions.ILike(u.UserName!, pattern, "!") ||
                EF.Functions.ILike(u.Email!, pattern, "!") || EF.Functions.ILike(u.PhoneNumber!, pattern, "!") ||
                db.Students.Any(s => s.UserId == u.Id && EF.Functions.ILike(s.FullName!, pattern, "!")));
        }
        return await Project(query.OrderBy(u => u.Id)).ReadPage(page, pageSize, ct);
    }

    public async Task<UserView> Details(int id, CancellationToken ct) =>
        await Project(db.Users.AsNoTracking().Where(u => u.Id == id)).SingleOrDefaultAsync(ct)
        ?? throw new RuleException("UserNotFound", ErrorKind.Missing);

    private IQueryable<UserView> Project(IQueryable<IdentityUser<int>> query) =>
        query.Select(u => new UserView(u.Id, u.UserName, u.Email, u.PhoneNumber, EF.Property<bool>(u, "IsActive"),
            db.Students.Where(s => s.UserId == u.Id).Select(s => (int?)s.Id).SingleOrDefault(),
            db.Students.Where(s => s.UserId == u.Id).Select(s => s.FullName).SingleOrDefault(),
            db.Students.Where(s => s.UserId == u.Id).Select(s => (int?)s.UniversityId).SingleOrDefault(),
            (from ur in db.UserRoles join r in db.Roles on ur.RoleId equals r.Id
             where ur.UserId == u.Id orderby r.Name select r.Name!).ToList()));

    public async Task<UserView> Provision(int actor, ProvisionUserRequest request, CancellationToken ct)
    {
        if (request.Role is not (MasarRoles.BusOwner or MasarRoles.BusStaff))
            throw new RuleException("InvalidProvisioningRole", ErrorKind.Invalid);
        var email = ValidateEmail(request.Email);
        var phone = ValidatePhone(request.PhoneNumber);
        ValidatePassword(request.Password);
        await using var tx = await db.Database.BeginTransactionAsync(ct);
        await LockAdministration(ct);
        await EnsureAdministrator(actor, ct);
        var user = await CreateAccount(email, phone, request.Password, request.Role, ct);
        db.Audit(actor, "UserProvisioned", user.Id, clock.GetUtcNow(), user.Id);
        await db.SaveChangesAsync(ct);
        var result = await Details(user.Id, ct);
        await tx.CommitAsync(ct);
        return result;
    }

    public async Task<UserView> Activate(int actor, int id, bool active, CancellationToken ct)
    {
        await using var tx = await db.Database.BeginTransactionAsync(ct);
        await LockAdministration(ct);
        await EnsureAdministrator(actor, ct);
        var user = await LockUser(id, ct);
        var enabled = db.Entry(user).Property<bool>("IsActive");
        if (enabled.CurrentValue != active)
        {
            if (!active && await users.IsInRoleAsync(user, MasarRoles.Admin))
                await EnsureOtherAdministrator(id, ct);
            enabled.CurrentValue = active;
            Check(await users.UpdateSecurityStampAsync(user));
            db.Audit(actor, active ? "UserActivated" : "UserDeactivated", id, clock.GetUtcNow(), id);
            await db.SaveChangesAsync(ct);
        }
        var result = await Details(id, ct);
        await tx.CommitAsync(ct);
        return result;
    }

    public async Task<UserView> ReplaceRoles(int actor, int id, UserRolesRequest request, CancellationToken ct)
    {
        if (request.Roles == null || request.Roles.Any(r => !MasarRoles.IsKnown(r)) ||
            request.Roles.Distinct(StringComparer.Ordinal).Count() != request.Roles.Length)
            throw new RuleException("InvalidRole", ErrorKind.Invalid);
        var desired = request.Roles.ToHashSet(StringComparer.Ordinal);
        await using var tx = await db.Database.BeginTransactionAsync(ct);
        await LockAdministration(ct);
        await EnsureAdministrator(actor, ct);
        var user = await LockUser(id, ct);
        var hasStudent = await db.Students.AnyAsync(s => s.UserId == id, ct);
        if (desired.Contains(MasarRoles.Student) != hasStudent)
            throw new RuleException("StudentRoleRequiresProfile", ErrorKind.Invalid);
        var current = (await users.GetRolesAsync(user)).ToHashSet(StringComparer.Ordinal);
        if (!desired.SetEquals(current))
        {
            if (current.Contains(MasarRoles.Admin) && !desired.Contains(MasarRoles.Admin) &&
                db.Entry(user).Property<bool>("IsActive").CurrentValue)
                await EnsureOtherAdministrator(id, ct);
            var added = desired.Except(current).Order().ToArray();
            var removed = current.Except(desired).Order().ToArray();
            foreach (var role in added)
                await EnsureRole(role, ct);
            if (removed.Length > 0)
                Check(await users.RemoveFromRolesAsync(user, removed));
            if (added.Length > 0)
                Check(await users.AddToRolesAsync(user, added));
            Check(await users.UpdateSecurityStampAsync(user));
            db.Audit(actor, "UserRolesChanged", id, clock.GetUtcNow(), id);
            await db.SaveChangesAsync(ct);
        }
        var result = await Details(id, ct);
        await tx.CommitAsync(ct);
        return result;
    }

    // Explicit operator-only command. Never an HTTP endpoint and never runs on startup.
    public async Task BootstrapAdministrator(string? email, string? phone, string? password, CancellationToken ct)
    {
        var validEmail = ValidateEmail(email);
        var validPhone = ValidatePhone(phone);
        ValidatePassword(password);
        await using var tx = await db.Database.BeginTransactionAsync(ct);
        await LockAdministration(ct);
        if (await Admins().AnyAsync(ct))
            throw new RuleException("AdministratorAlreadyExists");
        var user = await CreateAccount(validEmail, validPhone, password!, MasarRoles.Admin, ct);
        db.Audit(user.Id, "AdministratorBootstrapped", user.Id, clock.GetUtcNow(), user.Id);
        await db.SaveChangesAsync(ct);
        await tx.CommitAsync(ct);
    }

    private async Task<IdentityUser<int>> CreateAccount(string email, string phone, string password, string role,
        CancellationToken ct)
    {
        // Email is also the login name; check existing email even for legacy non-email usernames.
        ct.ThrowIfCancellationRequested();
        if (await users.FindByEmailAsync(email) != null)
            throw new RuleException("DuplicateAccount");
        var user = new IdentityUser<int> { UserName = email, Email = email, PhoneNumber = phone };
        // A new shadow bool starts as false even though the database default is true.
        db.Entry(user).Property<bool>("IsActive").CurrentValue = true;
        try
        {
            Check(await users.CreateAsync(user, password));
            await EnsureRole(role, ct);
            Check(await users.AddToRoleAsync(user, role));
            ct.ThrowIfCancellationRequested();
            return user;
        }
        catch (DbUpdateException ex) when (ex.InnerException is PostgresException
            { SqlState: PostgresErrorCodes.UniqueViolation, ConstraintName: "EmailIndex" or "UserNameIndex" })
        {
            throw new RuleException("DuplicateAccount");
        }
    }

    private async Task EnsureRole(string role, CancellationToken ct)
    {
        if (await roles.RoleExistsAsync(role))
            return;
        // Separate schema-scoped lock for lazy creation of the four approved Identity roles.
        await db.Database.ExecuteSqlRawAsync("SELECT pg_advisory_xact_lock(hashtext(current_schema()), 137102)", ct);
        if (!await roles.RoleExistsAsync(role))
            Check(await roles.CreateAsync(new IdentityRole<int>(role)));
    }

    private Task LockAdministration(CancellationToken ct) =>
        db.Database.ExecuteSqlRawAsync("SELECT pg_advisory_xact_lock(hashtext(current_schema()), 137101)", ct);

    private IQueryable<IdentityUser<int>> Admins() =>
        db.Users.AsNoTracking().Where(u => db.UserRoles.Any(ur => ur.UserId == u.Id &&
            db.Roles.Any(r => r.Id == ur.RoleId && r.Name == MasarRoles.Admin)));

    private async Task EnsureAdministrator(int actor, CancellationToken ct)
    {
        // Recheck after acquiring the administration lock, not only at JWT authentication.
        if (!await Admins().AnyAsync(u => u.Id == actor && EF.Property<bool>(u, "IsActive"), ct))
            throw new RuleException("AdministratorRequired", ErrorKind.Forbidden);
    }

    private async Task EnsureOtherAdministrator(int excluded, CancellationToken ct)
    {
        var now = DateTimeOffset.UtcNow;
        if (!await Admins().AnyAsync(u => u.Id != excluded && EF.Property<bool>(u, "IsActive") &&
            u.PasswordHash != null && u.SecurityStamp != null && u.UserName != null && !u.TwoFactorEnabled &&
            (!u.LockoutEnabled || u.LockoutEnd == null || u.LockoutEnd <= now), ct))
            throw new RuleException("LastActiveAdministrator");
    }

    private async Task<IdentityUser<int>> LockUser(int id, CancellationToken ct)
    {
        // The authenticated actor may already be tracked by JWT validation in this scope.
        var user = await db.Users.FromSql($"""SELECT * FROM "Users" WHERE "Id" = {id} FOR NO KEY UPDATE""")
            .SingleOrDefaultAsync(ct) ?? throw new RuleException("UserNotFound", ErrorKind.Missing);
        await db.Entry(user).ReloadAsync(ct);
        return user;
    }

    private static void Check(IdentityResult result)
    {
        if (result.Succeeded)
            return;
        if (result.Errors.Any(e => e.Code is "DuplicateEmail" or "DuplicateUserName"))
            throw new RuleException("DuplicateAccount");
        if (result.Errors.Any(e => e.Code == "ConcurrencyFailure"))
            throw new RuleException("UserChanged");
        // Identity descriptions may include submitted account information; return only a stable code.
        throw new RuleException("IdentityValidationFailed", ErrorKind.Invalid);
    }

    private static string ValidateName(string? value)
    {
        var name = string.Join(" ", (value ?? "").Split((char[]?)null, StringSplitOptions.RemoveEmptyEntries));
        if (name.Length is 0 or > 200 || name.Any(char.IsControl))
            throw new RuleException("InvalidFullName", ErrorKind.Invalid);
        return name;
    }

    private static string ValidateEmail(string? value)
    {
        var email = value?.Trim();
        if (string.IsNullOrEmpty(email) || email.Length > 256 || email.Any(c => char.IsControl(c) || char.IsWhiteSpace(c)) ||
            !new EmailAddressAttribute().IsValid(email))
            throw new RuleException("InvalidEmail", ErrorKind.Invalid);
        return email;
    }

    private static string ValidatePhone(string? value)
    {
        var phone = value?.Trim();
        if (string.IsNullOrEmpty(phone) || phone.Length > 32 || phone.Any(char.IsControl) ||
            !new PhoneAttribute().IsValid(phone) || !phone.Any(char.IsDigit))
            throw new RuleException("InvalidPhoneNumber", ErrorKind.Invalid);
        return phone;
    }

    private static void ValidatePassword(string? password)
    {
        if (string.IsNullOrEmpty(password) || password.Length > 256)
            throw new RuleException("InvalidPassword", ErrorKind.Invalid);
    }
}
