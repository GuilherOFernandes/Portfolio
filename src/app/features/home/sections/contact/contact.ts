import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  ElementRef,
  inject,
  Injector,
  signal,
  viewChildren,
} from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { contactDetails } from '../../../../content/contact';
import { Web3Forms } from './web3forms';

type SubmissionStatus = 'idle' | 'sending' | 'success' | 'error';

@Component({
  selector: 'app-contact',
  imports: [NgOptimizedImage, ReactiveFormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact {
  private readonly web3Forms = inject(Web3Forms);
  private readonly destroyRef = inject(DestroyRef);
  private readonly injector = inject(Injector);
  private readonly fields =
    viewChildren<ElementRef<HTMLInputElement | HTMLTextAreaElement>>('contactField');

  protected readonly details = contactDetails;
  protected readonly submitted = signal(false);
  protected readonly status = signal<SubmissionStatus>('idle');
  protected readonly isSending = computed(() => this.status() === 'sending');
  protected readonly form = inject(NonNullableFormBuilder).group({
    email: ['', [Validators.required, Validators.email]],
    message: ['', [Validators.required, Validators.pattern(/\S/)]],
    botcheck: false,
  });

  protected submit(): void {
    const { email, message, botcheck } = this.form.getRawValue();
    if (this.isSending() || botcheck) {
      return;
    }

    this.submitted.set(true);
    if (this.form.invalid) {
      this.status.set('idle');
      this.focusFirstInvalidField();
      return;
    }

    this.status.set('sending');
    this.web3Forms
      .send({
        email: email.trim(),
        message: message.trim(),
        botcheck,
      })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: () => {
          this.form.reset();
          this.submitted.set(false);
          this.status.set('success');
        },
        error: () => this.status.set('error'),
      });
  }

  private focusFirstInvalidField(): void {
    const index = this.form.controls.email.invalid ? 0 : 1;

    afterNextRender(
      { write: () => this.fields()[index]?.nativeElement.focus() },
      { injector: this.injector },
    );
  }
}
