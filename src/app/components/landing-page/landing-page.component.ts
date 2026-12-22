import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { LanguageService } from '../../services/language.service';
import { CommonModule } from '@angular/common';
import { SocialLinksComponent } from "../../shared/social-links/social-links.component";
import { MainContentComponent } from '../main-content/main-content.component';

@Component({
    selector: 'app-landing-page',
    imports: [CommonModule, SocialLinksComponent],
    templateUrl: './landing-page.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './landing-page.component.scss'
})

export class LandingPageComponent {
  main = inject(MainContentComponent);
  ls = inject(LanguageService);

  constructor() { }

}
