import { Component, ChangeDetectionStrategy } from '@angular/core';
import { LanguageService } from '../../services/language.service';

@Component({
    selector: 'app-about-me',
    imports: [],
    templateUrl: './about-me.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './about-me.component.scss'
})
export class AboutMeComponent {

  constructor(public ls: LanguageService) { }

}
