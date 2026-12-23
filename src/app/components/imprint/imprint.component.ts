import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { LanguageService } from '../../services/language.service';
import { ScrollService } from '../../services/scroll.service';

@Component({
  selector: 'app-imprint',
  imports: [],
  templateUrl: './imprint.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './imprint.component.scss'
})

export class ImprintComponent {
  ls = inject(LanguageService);
  scroll = inject(ScrollService);

  source: string = 'assets/icons/back-arrow.png';

  constructor() { }

}
