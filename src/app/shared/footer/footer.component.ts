import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { SocialLinksComponent } from "../social-links/social-links.component";
import { ScrollService } from '../../services/scroll.service';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-footer',
  imports: [SocialLinksComponent],
  templateUrl: './footer.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrls: ['./../../../style/styles.scss', './footer.component.scss',]
})

export class FooterComponent {
  ls = inject(LanguageService);
  scroll = inject(ScrollService);
}
