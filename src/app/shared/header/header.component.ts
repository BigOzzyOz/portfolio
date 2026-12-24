
import { Component, inject, ChangeDetectionStrategy, HostListener, signal, WritableSignal, viewChild, ElementRef } from '@angular/core';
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

  languageBurger: WritableSignal<boolean> = signal(false);
  burgerMenu: WritableSignal<boolean> = signal(false);
  burger: string = 'assets/icons/burger.png';
  headerLinks: string[] = ['aboutMe', 'skills', 'portfolio', 'references', 'contact'];
  languageButton = viewChild<ElementRef<HTMLButtonElement>>('languageButton');

  constructor() { }

  toggleBurger(e: Event) {
    if (e.type === 'mouseout') this.burger = this.burgerMenu() ? 'assets/icons/close-final.png' : 'assets/icons/burger.png';
    else if (e.type === 'mouseover') this.burger = this.burgerMenu() ? 'assets/icons/close-medium.png' : 'assets/icons/burger-transition.png';
    else if (e.type === 'click') {
      this.burger = !this.burgerMenu() ? 'assets/icons/close-medium.png' : 'assets/icons/burger-transition.png';
      setTimeout(() => {
        this.burgerMenu.set(!this.burgerMenu());
        this.burger = this.burgerMenu() ? 'assets/icons/close-final.png' : 'assets/icons/burger.png';
      }, 125);
    }
  }

  checkBurgerMenu() {
    this.languageBurger.set(false);
    this.burgerMenu.set(false);
    this.burger = 'assets/icons/burger.png'
  }

  closeLanguageMenuOnFocusOut(event: FocusEvent) {
    const next = event.relatedTarget as HTMLElement | null;
    if (next && !next.closest('.language')) {
      this.languageBurger.set(false);
    }
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: Event) {
    const target = event.target as HTMLElement;
    if (!target.closest('.language')) this.languageBurger.set(false);
  }

  @HostListener('document:keydown.escape')
  onEscape() {
    if (this.burgerMenu()) {
      this.burgerMenu.set(false);
      this.burger = 'assets/icons/burger.png';
    }
    if (this.languageBurger()) {
      this.languageBurger.set(false);
      this.languageButton()?.nativeElement.focus();
    }
  }


}
