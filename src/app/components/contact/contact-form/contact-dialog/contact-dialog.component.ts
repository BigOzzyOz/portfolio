import { Component, ElementRef, inject, output, afterNextRender, viewChild } from '@angular/core';
import { LanguageService } from '../../../../services/language.service';

@Component({
  selector: 'app-contact-dialog',
  imports: [],
  templateUrl: './contact-dialog.component.html',
  styleUrl: './contact-dialog.component.scss'
})

export class ContactDialogComponent {
  ls = inject(LanguageService);

  closed = output<void>();
  dialog = viewChild<ElementRef<HTMLDialogElement>>(
    /* v8 ignore next -- Angular query initializer is mis-mapped by V8 coverage. */
    'dialog'
  );


  constructor() {
    afterNextRender(() => {
      this.dialog()?.nativeElement.showModal();
    });
  }

  closeModal() {
    this.dialog()?.nativeElement.close();
  }
}