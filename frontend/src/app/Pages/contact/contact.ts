import { Component, inject, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { apiErrorMessage } from '../../Core/api-error';
import { ContactService } from '../../Core/Services/contact-service';
import { EnglishOnly } from '../../Shared/Directive/english-only';
import { NumbersOnly } from '../../Shared/Directive/numbers-only';

@Component({
  imports: [EnglishOnly, NumbersOnly, FormsModule],
  selector: 'app-contact',
  styleUrl: './contact.css',
  templateUrl: './contact.html',
})
export class Contact {
  private contactService = inject(ContactService);
  contact = { name: '', email: '', number: '', subject: '', message: '' };
  sending = signal(false);
  sent = signal(false);
  error = signal<string | null>(null);

  onSubmit(form: NgForm): void {
    if (form.invalid) {
      form.control.markAllAsTouched();
      return;
    }
    this.sending.set(true);
    this.sent.set(false);
    this.error.set(null);

    const { number, ...rest } = this.contact;
    this.contactService.send({ ...rest, phoneNumber: number }).subscribe({
      next: () => {
        this.sending.set(false);
        this.sent.set(true);
        form.resetForm();
      },
      error: (err) => {
        this.sending.set(false);
        this.error.set(apiErrorMessage(err, 'Your message was not sent. Please try again.'));
      },
    });
  }
}
