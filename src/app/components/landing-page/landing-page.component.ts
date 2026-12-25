import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { LanguageService } from '../../services/language.service';
import { CommonModule } from '@angular/common';
import { SocialLinksComponent } from "../../shared/social-links/social-links.component";
import { ScrollService } from '../../services/scroll.service';

@Component({
  selector: 'app-landing-page',
  imports: [CommonModule, SocialLinksComponent, NgOptimizedImage],
  templateUrl: './landing-page.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './landing-page.component.scss'
})

export class LandingPageComponent {
  scroll = inject(ScrollService);
  ls = inject(LanguageService);

  constructor() { }

}
