import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { LanguageService } from '../../services/language.service';
import { ScrollService } from '../../services/scroll.service';

@Component({
  selector: 'app-privacy',
  imports: [],
  templateUrl: './privacy.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './privacy.component.scss'
})
export class PrivacyComponent {
  ls = inject(LanguageService);
  scroll = inject(ScrollService);

  source: string = 'assets/icons/back-arrow.png';

  constructor() { }
}
