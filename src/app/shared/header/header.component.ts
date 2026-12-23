
import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { ScrollService } from '../../services/scroll.service';
import { LanguageService } from '../../services/language.service';


@Component({
  selector: 'app-header',
  imports: [],
  templateUrl: './header.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrls: ['./header.component.scss']
})

export class HeaderComponent {
  ls = inject(LanguageService);
  scroll = inject(ScrollService);

  srcLanguage: string = 'assets/icons/globe.png';
  languageBurger: boolean = false;
  burger: string = 'assets/icons/burger.png';
  burgerMenu: boolean = false;
  headerLinks: string[] = ['aboutMe', 'skills', 'portfolio', 'references', 'contact'];


  constructor() { }

  toggleBurger(e: Event) {
    if (e.type === 'mouseout') this.burger = this.burgerMenu ? 'assets/icons/close-final.png' : 'assets/icons/burger.png';
    else if (e.type === 'mouseover') this.burger = this.burgerMenu ? 'assets/icons/close-medium.png' : 'assets/icons/burger-transition.png';
    else if (e.type === 'click') {
      this.burger = !this.burgerMenu ? 'assets/icons/close-medium.png' : 'assets/icons/burger-transition.png';
      setTimeout(() => {
        this.burgerMenu = !this.burgerMenu;
        this.burger = this.burgerMenu ? 'assets/icons/close-final.png' : 'assets/icons/burger.png';
      }, 125);
    }
  }


  checkBurgerMenu() {
    this.languageBurger = false;
    this.burgerMenu = false;
    this.burger = this.burgerMenu ? 'assets/icons/close-final.png' : 'assets/icons/burger.png'
  }
}
