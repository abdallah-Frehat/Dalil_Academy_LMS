using DalilAcademy.Core.Entities;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace DalilAcademy.Infra.Data.Configuration;

public class PaymentConfiguration : IEntityTypeConfiguration<Payment>
{
    public void Configure(EntityTypeBuilder<Payment> builder)
    {
        builder.HasKey(p => p.Id);

        builder.Property(p => p.Status)
              .HasConversion<string>()
              .HasMaxLength(20)
              .IsRequired();

        builder.Property(p => p.AmountJod)
              .HasPrecision(18, 2);

        builder.Property(p => p.AmountUsd)
              .HasPrecision(18, 2);

        builder.Property(p => p.Currency)
              .HasMaxLength(10)
              .IsRequired();

        builder.HasIndex(p => p.PayPalOrderId)
              .IsUnique();

        builder.HasOne(p => p.Enrollment)
              .WithMany(e => e.Payments)
              .HasForeignKey(p => p.EnrollmentId)
              .OnDelete(DeleteBehavior.Restrict);
    }
}