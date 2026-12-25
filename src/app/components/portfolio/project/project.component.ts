import { Component, inject, input } from '@angular/core';
import { ProjectService } from '../../../services/project.service';
import { Project } from '../../../interfaces/project';
import { LanguageService } from '../../../services/language.service';

@Component({
  selector: 'app-project',
  imports: [],
  templateUrl: './project.component.html',
  styleUrl: './project.component.scss'
})

export class ProjectComponent {
  ls = inject(LanguageService);
  projectService = inject(ProjectService);

  index = input<number>(0);
  disabled = input<boolean>(false);
  project = input.required<Project>();

}
