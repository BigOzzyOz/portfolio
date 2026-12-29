
import { Component, inject, HostListener, signal, WritableSignal, viewChild, ElementRef, computed } from '@angular/core';
import { LanguageService } from '../../services/language.service';


@Component({
  selector: 'app-header',
  imports: [],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})

export class HeaderComponent {
  ls = inject(LanguageService);

  languageBurger: WritableSignal<boolean> = signal(false);
  burgerMenu: WritableSignal<boolean> = signal(false);
  burgerHover: WritableSignal<boolean> = signal(false);
  burger = computed(() => {
    if (this.burgerMenu()) return this.burgerHover() ? 'assets/icons/close-medium.png' : 'assets/icons/close-final.png';
    return this.burgerHover() ? 'assets/icons/burger-transition.png' : 'assets/icons/burger.png';
  });
  headerLinks: string[] = ['aboutMe', 'skills', 'portfolio', 'references', 'contact'];
  languageButton = viewChild<ElementRef<HTMLButtonElement>>(
    /* v8 ignore next -- Angular query initializer is mis-mapped by V8 coverage. */
    'languageButton'
  );
  burgerButton = viewChild<ElementRef<HTMLButtonElement>>('burgerButton');

  constructor() { }

  toggleBurger() {
    this.burgerMenu.set(!this.burgerMenu());
    this.burgerHover.set(false);
  }

  checkBurgerMenu() {
    this.languageBurger.set(false);
    this.burgerMenu.set(false);
  }

  closeLanguageMenuOnFocusOut(event: FocusEvent) {
    const next = event.relatedTarget as HTMLElement | null;
    if (next && !next.closest('.language')) this.languageBurger.set(false);
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: Event) {
    const target = event.target as HTMLElement;
    if (!target.closest('.language')) this.languageBurger.set(false);
  }

  @HostListener('document:keydown.escape')
  onEscape() {
    if (this.burgerMenu() && !this.languageBurger()) {
      this.burgerMenu.set(false);
      this.burgerButton()?.nativeElement.focus();
    }
    if (this.languageBurger()) {
      this.languageBurger.set(false);
      this.languageButton()?.nativeElement.focus();
    }
  }


}
