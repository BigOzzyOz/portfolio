import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HeaderComponent } from './header.component';

describe('HeaderComponent', () => {
    let component: HeaderComponent;
    let fixture: ComponentFixture<HeaderComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [HeaderComponent]
        })
            .compileComponents();

        fixture = TestBed.createComponent(HeaderComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });

    it('should change the language via the language menu', () => {
        const toggle: HTMLElement = fixture.nativeElement.querySelector('.language-toggle');
        const [german, english] = fixture.nativeElement.querySelectorAll('.language-menu button');

        toggle.click();
        fixture.detectChanges();
        expect(toggle.querySelector('img')?.getAttribute('src')).toContain('globe-hover');
        expect(component.languageBurger()).toBe(true);
        expect(component.languageBurger()).toBe(true);
        english.click();
        expect(component.ls.language).toBe('en');
        expect(component.languageBurger()).toBe(false);

        toggle.click();
        german.click();
        expect(component.ls.language).toBe('de');
        expect(component.languageBurger()).toBe(false);
    });

    it('should close the language menu when clicking outside', () => {
        component.languageBurger.set(true);
        document.body.click();
        expect(component.languageBurger()).toBe(false);
    });

    it('should close the language menu when pressing Escape', () => {
        component.languageBurger.set(true);
        const event = new KeyboardEvent('keydown', { key: 'Escape' });
        document.dispatchEvent(event);
        expect(component.languageBurger()).toBe(false);
    });

    it('should close the language menu on focus out', () => {
        component.languageBurger.set(true);
        const event = new FocusEvent('focusout', { relatedTarget: document.body });
        fixture.nativeElement.querySelector('.language').dispatchEvent(event);
        expect(component.languageBurger()).toBe(false);
    });

    it('should stay open when focusing inside the language menu', () => {
        component.languageBurger.set(true);
        const event = new FocusEvent('focusout', { relatedTarget: fixture.nativeElement.querySelector('.language-menu button') });
        fixture.nativeElement.querySelector('.language').dispatchEvent(event);
        expect(component.languageBurger()).toBe(true);
    });

    it('should change the burger icon on hover', () => {
        const burgerButton: HTMLElement = fixture.nativeElement.querySelector('.burger-toggle');
        const icon: HTMLElement = fixture.nativeElement.querySelector('img.burger');

        burgerButton.dispatchEvent(new MouseEvent('mouseenter'));
        fixture.detectChanges();
        expect(icon.getAttribute('src')).toContain('burger-transition');

        burgerButton.click();
        burgerButton.dispatchEvent(new MouseEvent('mouseenter'));
        fixture.detectChanges();
        expect(icon.getAttribute('src')).toContain('close-medium');

        burgerButton.dispatchEvent(new MouseEvent('mouseleave'));
        fixture.detectChanges();
        expect(icon.getAttribute('src')).toContain('close-final');
    });

    it('should open and close burger menu when clicked', () => {
        component.burgerMenu.set(false);
        const burgerButton: HTMLElement = fixture.nativeElement.querySelector('.burger-toggle');
        burgerButton.click();
        fixture.detectChanges();
        expect(burgerButton.getAttribute('aria-expanded')).toBe('true');
        burgerButton.click();
        fixture.detectChanges();
        expect(burgerButton.getAttribute('aria-expanded')).toBe('false');
    });

    it('should close the burger menu when pressing Escape', () => {
        component.burgerMenu.set(true);
        const event = new KeyboardEvent('keydown', { key: 'Escape' });
        document.dispatchEvent(event);
        fixture.detectChanges();
        const burgerButton: HTMLElement = fixture.nativeElement.querySelector('.burger-toggle');
        expect(burgerButton.getAttribute('aria-expanded')).toBe('false');
        expect(document.activeElement).toBe(burgerButton);
    });

    it('should close the burger menu when link is clicked', () => {
        component.burgerMenu.set(true);
        const link: HTMLElement = fixture.nativeElement.querySelector('nav ul li a');
        link.click();
        fixture.detectChanges();
        const burgerButton: HTMLElement = fixture.nativeElement.querySelector('.burger-toggle');
        expect(burgerButton.getAttribute('aria-expanded')).toBe('false');
    });
});
