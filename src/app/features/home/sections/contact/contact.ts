import {
  ChangeDetectionStrategy,
  Component,
  DOCUMENT,
  ElementRef,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { contactDetails } from '../../../../content/contact';

@Component({
  selector: 'app-contact',
  imports: [NgOptimizedImage, ReactiveFormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact {
  private readonly document = inject(DOCUMENT);
  private readonly emailField = viewChild.required<ElementRef<HTMLInputElement>>('emailField');
  private readonly messageField =
    viewChild.required<ElementRef<HTMLTextAreaElement>>('messageField');

  protected readonly details = contactDetails;
  protected readonly submitted = signal(false);
  protected readonly form = inject(NonNullableFormBuilder).group({
    email: ['', [Validators.required, Validators.email]],
    message: ['', [Validators.required, Validators.pattern(/\S/)]],
  });

  protected openDraft(): void {
    this.submitted.set(true);
    const { email, message } = this.form.controls;

    if (email.invalid) {
      this.emailField().nativeElement.focus();
      return;
    }
    if (message.invalid) {
      this.messageField().nativeElement.focus();
      return;
    }

    const body = encodeURIComponent(
      `${message.value.trim()}\r\n\r\nE-mail para resposta: ${email.value.trim()}`,
    );
    const link = this.document.createElement('a');
    link.href = `mailto:${this.details.email}?subject=${encodeURIComponent('Contato pelo portfólio')}&body=${body}`;
    link.click();
  }
}
