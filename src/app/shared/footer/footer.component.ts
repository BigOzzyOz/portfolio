import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { SocialLinksComponent } from "../social-links/social-links.component";
import { MainContentComponent } from '../../components/main-content/main-content.component';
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
  main = inject(MainContentComponent);
}
