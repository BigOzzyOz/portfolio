import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { ContactFormComponent } from "./contact-form/contact-form.component";
import { LanguageService } from '../../services/language.service';

@Component({
    selector: 'app-contact',
    imports: [ContactFormComponent],
    templateUrl: './contact.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './contact.component.scss'
})

export class ContactComponent {
  ls = inject(LanguageService);

}
