import { Component, ElementRef, HostListener, inject, output, ChangeDetectionStrategy } from '@angular/core';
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
  private elementRef = inject(ElementRef);

  closed = output<void>();

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent) {
    if (!this.elementRef.nativeElement.contains(event.target)) {
      this.closeModal();
    }
  }

  @HostListener('document:keydown.escape')
  onEscape() {
    this.closeModal();
  }

  closeModal() {
    this.closed.emit();
  }
}