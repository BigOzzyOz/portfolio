import { Component, inject, ChangeDetectionStrategy, signal, WritableSignal, ElementRef } from '@angular/core';
import { FormControl, FormGroup, FormsModule, Validators, ReactiveFormsModule } from '@angular/forms';
import { ContactDialogComponent } from './contact-dialog/contact-dialog.component';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { LanguageService } from '../../../services/language.service';
import * as Sentry from '@sentry/angular';

@Component({
  selector: 'app-contact-form',
  imports: [FormsModule, ReactiveFormsModule, ContactDialogComponent, CommonModule],
  templateUrl: './contact-form.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './contact-form.component.scss'
})

export class ContactFormComponent {
  ls = inject(LanguageService);
  http = inject(HttpClient);
  private elementRef = inject(ElementRef);

  mailTest: boolean = false;
  errorName: WritableSignal<boolean> = signal(false);
  errorPrivacy: WritableSignal<boolean> = signal(false);
  errorText: WritableSignal<boolean> = signal(false);
  errorEmail: WritableSignal<boolean> = signal(false);
  submitSuccess: boolean = false;
  sending: boolean = false;
  submitError: boolean = false;

  contactMessage = new FormGroup({
    name: new FormControl('', [Validators.required, Validators.pattern('^[a-zA-ZäöüÄÖÜß\\s]+$'), Validators.minLength(3), Validators.maxLength(40)]),
    email: new FormControl('', [Validators.email, Validators.required, Validators.pattern('[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$')]),
    message: new FormControl('', [Validators.required, Validators.minLength(4),
    Validators.maxLength(1000)]),
    privacy: new FormControl(false, [Validators.requiredTrue]),
    website: new FormControl('')
  });

  post = {
    endPoint: 'https://jan-holtschke.de/sendmail.php',
    body: (payload: any) => JSON.stringify(payload),
    options: {
      headers: {
        'Content-Type': 'text/plain',
      },
      responseType: 'text' as const,
    },
  };

  constructor() { }


  sendForm() {
    if (this.sending) return;
    if (this.contactMessage.invalid) {
      this.showError();
      this.focusFirstInvalidField();
    }
    else this.sendMail();
  }


  resetBoolean() {
    this.errorName.set(false);
    this.errorEmail.set(false);
    this.errorText.set(false);
    this.errorPrivacy.set(false);
  }


  showError() {
    this.errorName.set(this.contactMessage.controls.name.invalid ? true : false);
    this.errorEmail.set(this.contactMessage.controls.email.invalid ? true : false);
    this.errorText.set(this.contactMessage.controls.message.invalid ? true : false);
    this.errorPrivacy.set(this.contactMessage.controls.privacy.invalid ? true : false);
  }

  focusFirstInvalidField() {
    const formElement: HTMLElement = this.elementRef.nativeElement;
    const firstInvalidControl: HTMLElement | null = formElement.querySelector('input.ng-invalid, textarea.ng-invalid');
    firstInvalidControl?.focus();
  }


  sendMail() {
    if (this.prodMode()) this.submitToServer();
    else if (this.testMode()) this.mailSuccess();
  }


  mailSuccess() {
    this.submitSuccess = true;
    this.contactMessage.reset();
    this.resetBoolean();
  }


  submitToServer() {
    this.sending = true;
    this.submitError = false;
    this.http
      .post(this.post.endPoint, this.post.body(this.contactMessage.value), this.post.options)
      .subscribe({
        next: () => {
          this.sending = false;
          this.mailSuccess();
        },
        error: (error) => {
          this.sending = false;
          this.submitError = true;
          Sentry.captureException(new Error(`Failed to submit contact form (HTTP ${error.status})`));
        },
      });
  }


  prodMode() {
    return this.contactMessage.dirty && this.contactMessage.valid && !this.mailTest;
  }


  testMode() {
    return this.contactMessage.dirty && this.contactMessage.valid && this.mailTest;
  }
}




