import { Component, inject, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { LandingPageComponent } from "../../components/landing-page/landing-page.component";
import { AboutMeComponent } from "../../components/about-me/about-me.component";
import { SkillsComponent } from "../../components/skills/skills.component";
import { PortfolioComponent } from "../../components/portfolio/portfolio.component";
import { ReferencesComponent } from "../../components/references/references.component";
import { ContactComponent } from "../contact/contact.component";
import { ScrollService } from '../../services/scroll.service';

@Component({
  selector: 'app-main-content',
  imports: [LandingPageComponent, AboutMeComponent, SkillsComponent, PortfolioComponent, ReferencesComponent, ContactComponent],
  templateUrl: './main-content.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './main-content.component.scss'
})

export class MainContentComponent implements OnInit {
  private scroll = inject(ScrollService);

  ngOnInit(): void {
    if (window.location.search.includes('scrollTo=')) {
      const anchor = window.location.search.split('scrollTo=')[1];
      setTimeout(() => this.scroll.scrollTo(anchor, 0), 600);
    }
  }
}