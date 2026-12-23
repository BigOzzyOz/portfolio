import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { SkillCollectionComponent } from "./skill-collection/skill-collection.component";
import { ScrollService } from '../../services/scroll.service';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-skills',
  imports: [SkillCollectionComponent],
  templateUrl: './skills.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './skills.component.scss'
})
export class SkillsComponent {
  scroll = inject(ScrollService);
  ls = inject(LanguageService);

  constructor() { }

}
