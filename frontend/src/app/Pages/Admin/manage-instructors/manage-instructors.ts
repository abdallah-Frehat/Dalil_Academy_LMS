import { Component, OnInit, TemplateRef, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { apiErrorMessage } from '../../../Core/api-error';
import { InstructorService } from '../../../Core/Services/instructor-service';
import { InstructorDto } from '../../../Models/instructorDto';

@Component({
  imports: [ReactiveFormsModule, MatDialogModule],
  selector: 'app-manage-instructors',
  styleUrl: './manage-instructors.css',
  templateUrl: './manage-instructors.html',
})
export class ManageInstructors implements OnInit {
  private service = inject(InstructorService);
  private dialog = inject(MatDialog);

  instructors = signal<InstructorDto[]>([]);
  loading = signal(true);
  loadError = signal(false);
  pageError = signal<string | null>(null);
  editing = signal<InstructorDto | null>(null);
  saving = signal(false);
  formError = signal<string | null>(null);

  form = inject(FormBuilder).nonNullable.group({
    fullName: ['', [Validators.required, Validators.maxLength(50)]],
    email: ['', [Validators.required, Validators.email, Validators.maxLength(200)]],
  });

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading.set(true);
    this.loadError.set(false);
    this.service.getAllInstructor().subscribe({
      next: (items) => {
        this.instructors.set(items);
        this.loading.set(false);
      },
      error: () => {
        this.loadError.set(true);
        this.loading.set(false);
      },
    });
  }

  openForm(template: TemplateRef<unknown>, instructor: InstructorDto | null = null): void {
    this.editing.set(instructor);
    this.formError.set(null);
    this.form.reset({ fullName: instructor?.fullName.trim() ?? '', email: instructor?.email ?? '' });
    this.dialog.open(template, { width: '460px', maxWidth: '95vw' });
  }

  save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.saving.set(true);
    this.formError.set(null);

    const value = this.form.getRawValue();
    const current = this.editing();
    const next = () => {
      this.saving.set(false);
      this.dialog.closeAll();
      this.load();
    };
    const error = (err: Parameters<typeof apiErrorMessage>[0]) => {
      this.saving.set(false);
      this.formError.set(apiErrorMessage(err, 'We could not save the instructor. Please try again.'));
    };

    if (current) this.service.update(current.id, value).subscribe({ next, error });
    else this.service.create(value).subscribe({ next, error });
  }

  confirmDelete(template: TemplateRef<unknown>, instructor: InstructorDto): void {
    this.pageError.set(null);
    this.dialog
      .open(template, { width: '420px', data: instructor })
      .afterClosed()
      .subscribe((confirmed) => {
        if (confirmed !== true) return;
        this.service.delete(instructor.id).subscribe({
          next: () => this.load(),
          error: (err) =>
            this.pageError.set(
              err.status === 409
                ? `${instructor.fullName.trim()} still has courses. Delete those courses first.`
                : 'We could not delete the instructor. Please try again.'
            ),
        });
      });
  }
}
