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
});
