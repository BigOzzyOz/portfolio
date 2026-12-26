import { Component, inject } from '@angular/core';
import { ProjectComponent } from "./project/project.component";
import { ProjectService } from '../../services/project.service';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-portfolio',
  imports: [ProjectComponent],
  templateUrl: './portfolio.component.html',
  styleUrl: './portfolio.component.scss'
})

export class PortfolioComponent {
  ls = inject(LanguageService);
  projectService = inject(ProjectService);

}
