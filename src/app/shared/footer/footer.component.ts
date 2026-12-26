import { Component, inject } from '@angular/core';
import { SocialLinksComponent } from "../social-links/social-links.component";
import { ScrollService } from '../../services/scroll.service';
import { LanguageService } from '../../services/language.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  imports: [SocialLinksComponent, RouterLink],
  templateUrl: './footer.component.html',
  styleUrls: ['./../../../style/styles.scss', './footer.component.scss',]
})

export class FooterComponent {
  ls = inject(LanguageService);
  scroll = inject(ScrollService);
}
