import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { LanguageService } from '../../services/language.service';
import { MainContentComponent } from '../main-content/main-content.component';

@Component({
    selector: 'app-imprint',
    imports: [],
    templateUrl: './imprint.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './imprint.component.scss'
})

export class ImprintComponent {
  ls = inject(LanguageService);
  main = inject(MainContentComponent);

  source: string = 'assets/icons/back-arrow.png';

  constructor() { }

}
