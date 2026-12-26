import { Component, ElementRef, HostListener, inject, output, ChangeDetectionStrategy, afterNextRender, viewChild } from '@angular/core';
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

  closed = output<void>();
  dialog = viewChild<ElementRef<HTMLDialogElement>>('dialog');

  constructor() {
    afterNextRender(() => {
      this.dialog()?.nativeElement.showModal();
    });
  }

  closeModal() {
    this.dialog()?.nativeElement.close();
  }
}