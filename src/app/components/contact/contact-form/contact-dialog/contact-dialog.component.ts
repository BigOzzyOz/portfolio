import { Component, ElementRef, HostListener, inject, ChangeDetectionStrategy } from '@angular/core';
import { ContactFormComponent } from '../contact-form.component';
import { LanguageService } from '../../../../services/language.service';

@Component({
    selector: 'app-contact-dialog',
    imports: [],
    templateUrl: './contact-dialog.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './contact-dialog.component.scss'
})

export class ContactDialogComponent {
  ls = inject(LanguageService);

  constructor(private elementRef: ElementRef, public contactForm: ContactFormComponent) { }

  @HostListener('document:click', ['$event'])

  onDocumentClick(event: MouseEvent) {
    if (!this.elementRef.nativeElement.contains(event.target)) {
      this.closeModal();
    }
  }

  closeModal() {
    this.contactForm.submitSuccess = false;
  }

}
