import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { LanguageService } from '../../services/language.service';
import { MainContentComponent } from '../main-content/main-content.component';

@Component({
    selector: 'app-privacy',
    imports: [],
    templateUrl: './privacy.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './privacy.component.scss'
})
export class PrivacyComponent {
  ls = inject(LanguageService);
  main = inject(MainContentComponent);

  source: string = 'assets/icons/back-arrow.png';

  constructor() { }
}
