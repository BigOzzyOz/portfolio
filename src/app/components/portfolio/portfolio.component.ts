import { Component, inject, Input, ChangeDetectionStrategy } from '@angular/core';
import { ProjectComponent } from "./project/project.component";
import { ProjectService } from '../../services/project.service';
import { Project } from '../../interfaces/project';
import { LanguageService } from '../../services/language.service';

@Component({
    selector: 'app-portfolio',
    imports: [ProjectComponent],
    templateUrl: './portfolio.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './portfolio.component.scss'
})

export class PortfolioComponent {
  ls = inject(LanguageService);
  projectService = inject(ProjectService);

  @Input() index: number = 0;
  @Input() disabled: boolean = false;
  @Input() language: string = '';
  @Input() project: Project = {
    name: '',
    technologies: [],
    description: {},
    link: '',
    gitLink: '',
    img: ''
  };

  constructor() { }
}
