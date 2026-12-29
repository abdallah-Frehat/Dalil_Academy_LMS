using DalilAcademy.Core.DTOs;
using DalilAcademy.Core.Entities;
using DalilAcademy.Core.Repository;
using DalilAcademy.Core.Security;
using DalilAcademy.Core.Service;
using static DalilAcademy.Core.DTOs.Auth;

namespace DalilAcademy.Infra.Service
{
    public class AuthService(
        IUserRepository userRepository,
        IStudentRepository studentRepository,
        IPasswordHasher passwordHasher,
        ITokenService tokenService) : IAuthService
    {
        public async Task<LoginResponseDto> LoginAsync(LoginRequestDto dto)
        {
            var normalizedEmail = dto.Email.Trim().ToLowerInvariant();
            var user = await userRepository.GetByEmailAsync(normalizedEmail);

            if (user is null || !passwordHasher.VerifyPassword(dto.Password, user.PasswordHash))
            {
                throw new UnauthorizedAccessException("Invalid email or password");
            }

            var (token, expiresAt) = tokenService.CreateToken(user);

            return new LoginResponseDto(token, expiresAt, user.Role);
        }

        public async Task<RegisterDto> RegisterAsync(RegisterDto registerDto)
        {
            var normalizedEmail = registerDto.Email.Trim().ToLowerInvariant();

            var existingUser = await userRepository.GetByEmailAsync(normalizedEmail);
            if (existingUser is not null)
            {
                throw new InvalidOperationException("Email is already registered.");
            }

            var passwordHash = passwordHasher.Hash(registerDto.password);

            var newUser = new User
            {
                Email = normalizedEmail,
                PasswordHash = passwordHash,
                Role = Roles.Student // نختار أنه يكون طالب عشان أمن النظام
            };

            await userRepository.AddAsync(newUser);

            var student = new Student
            {
                FullName = registerDto.FullName.Trim(),
                Email = normalizedEmail,
                PhoneNumber = registerDto.PhoneNumber.Trim(),
                UserId = newUser.Id
            };

            await studentRepository.AddAsync(student);

            _ = tokenService.CreateToken(newUser);

            return new RegisterDto(
                newUser.Email,
                string.Empty,
                student.FullName,
                student.PhoneNumber,
                newUser.Role
            );
        }
    }
}
