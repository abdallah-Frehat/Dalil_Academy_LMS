import { Component, inject, OnDestroy, OnInit, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { englishOnly } from '../../validators/english-only';
import { apiErrorMessage } from '../../../Core/api-error';
import { InstructorService } from '../../../Core/Services/instructor-service';
import { InstructorDto } from '../../../Models/instructorDto';
import { CreateCourseDto } from '../../../Models/CreateCourse-dto';
import { UpdateCourseDto } from '../../../Models/UpdateCourseDto';
import { CourseService } from '../../../Core/Services/course-service';
import { imageUrl } from '../../../Core/image-url';
import { TRACKS } from '../../../Core/tracks';

export interface CourseDialogData {
  mode: 'create' | 'edit';
  id?: number;
  instructorId?: number;
}

@Component({
  imports: [
    ReactiveFormsModule,
    MatDialogModule,
  ],
  selector: 'app-course-form',
  styleUrl: './course-form.css',
  templateUrl: './course-form.html',
})
export class CourseForm implements OnInit, OnDestroy {
  private fb = inject(FormBuilder);
  private instructorService = inject(InstructorService);
  private courseService = inject(CourseService);
  private dialogRef = inject(MatDialogRef<CourseForm>);
  private dialogData = inject<{ instructorId?: number } | null>(MAT_DIALOG_DATA, {
    optional: true,
  });
  readonly data = inject<CourseDialogData>(MAT_DIALOG_DATA);
  readonly isEdit = this.data.mode === 'edit';
  readonly tracks = TRACKS;

  imageUrl: string | null = null;
  selectedFile: File | null = null;
  private localObjectUrl: string | null = null;

  instructors = signal<InstructorDto[]>([]);
  previewUrl = signal<string | null>(null);
  errorMessage = signal<string | null>(null);
  isSubmitting = signal(false);

  form = this.fb.nonNullable.group({
    title: [
      '',
      [
        Validators.required,
        Validators.minLength(3),
        Validators.maxLength(100),
        englishOnly(),
      ],
    ],
    price: [0, [Validators.required, Validators.min(0), Validators.max(99999)]],
    category: [''],
    description: ['', [Validators.maxLength(2000)]],
    instructorId: [
      this.dialogData?.instructorId ?? 0,
      [Validators.required, Validators.min(1)],
    ],
  });

  ngOnInit(): void {
    if (this.isEdit) {
      this.form.controls.instructorId.disable();
      if (this.data.id != undefined) {
        this.loadCourse(this.data.id);
      }
    } else {
      this.loadInstructor();
    }
  }

  ngOnDestroy(): void {
    this.revokeObjectUrl();
  }

  private revokeObjectUrl(): void {
    if (this.localObjectUrl) {
      URL.revokeObjectURL(this.localObjectUrl);
      this.localObjectUrl = null;
    }
  }

  loadCourse(id: number): void {
    this.courseService.getCourseById(id).subscribe({
      next: (response) => {
        this.form.patchValue({
          title: response.title,
          price: response.price,
          category: response.category ?? '',
          description: response.description ?? '',
        });
        this.imageUrl = response.imageUrl;
        if (!this.selectedFile) {
          this.previewUrl.set(imageUrl(this.imageUrl));
        }
      },
      error: (err) => {
        console.error('Error loading course:', err);
        this.errorMessage.set('Failed to load course details.');
      },
    });
  }

  closeDialog(): void {
    this.dialogRef?.close();
  }

  submit(): void {
    this.errorMessage.set(null);

    if (this.isEdit) {
      if (this.form.invalid) {
        this.form.markAllAsTouched();
        this.errorMessage.set('Check the highlighted fields.');
        return;
      }
      if (this.data.id == null) return;
    } else if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.errorMessage.set('Check the highlighted fields.');
      return;
    }

    const file = this.selectedFile;
    if (file) {
      this.isSubmitting.set(true);
      this.courseService.uploadImage(file).subscribe({
        next: (response) => {
          const uploadedUrl =
            response?.imageUrl ?? (response as { url?: string })?.url ?? null;
          if (!uploadedUrl) {
            this.isSubmitting.set(false);
            this.errorMessage.set('Upload succeeded but imageUrl was missing in response.');
            return;
          }
          this.imageUrl = uploadedUrl;
          this.saveCourse();
        },
        error: (err) => {
          console.error('Error uploading image:', err);
          this.isSubmitting.set(false);
          this.errorMessage.set(
            apiErrorMessage(err, 'Image upload failed (check size <= 2MB and format).')
          );
        },
      });
      return;
    }

    this.isSubmitting.set(true);
    this.saveCourse();
  }

  saveCourse(): void {
    const formValue = this.form.getRawValue();

    if (this.isEdit) {
      if (this.data.id == null) {
        this.isSubmitting.set(false);
        return;
      }

      const course: UpdateCourseDto = {
        title: formValue.title,
        price: formValue.price,
        imageUrl: this.imageUrl,
        category: formValue.category || null,
        description: formValue.description.trim() || null,
      };

      this.courseService.updateCourse(this.data.id, course).subscribe({
        next: () => {
          this.isSubmitting.set(false);
          this.dialogRef.close(true);
        },
        error: (err) => {
          console.error('Error updating course:', err);
          this.isSubmitting.set(false);
          this.errorMessage.set(apiErrorMessage(err, 'Failed to update course.'));
        },
      });
      return;
    }

    const course: CreateCourseDto = {
      title: formValue.title,
      price: formValue.price,
      instructorId: formValue.instructorId,
      imageUrl: this.imageUrl,
      category: formValue.category || null,
      description: formValue.description.trim() || null,
    };

    this.courseService.createCourseApi(course).subscribe({
      next: () => {
        this.isSubmitting.set(false);
        this.dialogRef.close(true);
      },
      error: (err) => {
        console.error('Error creating course:', err);
        this.isSubmitting.set(false);
        this.errorMessage.set(apiErrorMessage(err, 'Failed to create course.'));
      },
    });
  }

  loadInstructor(): void {
    this.instructorService.getAllInstructor().subscribe({
      next: (response) => {
        this.instructors.set(response);
      },
      error: () => this.errorMessage.set('We could not load the instructors. Close this window and try again.'),
    });
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.selectedFile = input.files?.[0] ?? null;
    this.errorMessage.set(null);

    this.revokeObjectUrl();
    if (this.selectedFile) {
      this.localObjectUrl = URL.createObjectURL(this.selectedFile);
      this.previewUrl.set(this.localObjectUrl);
    } else {
      this.previewUrl.set(imageUrl(this.imageUrl));
    }
  }
}
