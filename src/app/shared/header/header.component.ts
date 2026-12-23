
import { Component, inject, ChangeDetectionStrategy, HostListener, signal } from '@angular/core';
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

  srcLanguage: string = 'assets/icons/globe.png';
  languageBurger = signal(false);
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
    this.languageBurger.set(false);
    this.burgerMenu = false;
    this.burger = this.burgerMenu ? 'assets/icons/close-final.png' : 'assets/icons/burger.png'
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: Event) {
    const target = event.target as HTMLElement;
    if (!target.closest('.language')) this.languageBurger.set(false);
  }

  @HostListener('document:keydown.escape')
  onEscape() {
    this.languageBurger.set(false);
  }
}
