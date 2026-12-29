import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { By } from '@angular/platform-browser';
import { vi } from 'vitest';

import { ContactFormComponent } from './contact-form.component';
import { ContactDialogComponent } from './contact-dialog/contact-dialog.component';

describe('ContactFormComponent', () => {
    let component: ContactFormComponent;
    let fixture: ComponentFixture<ContactFormComponent>;
    let mockHttp: HttpTestingController;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [ContactFormComponent],
            providers: [provideHttpClientTesting()]
        })
            .compileComponents();

        fixture = TestBed.createComponent(ContactFormComponent);
        component = fixture.componentInstance;
        mockHttp = TestBed.inject(HttpTestingController);
        fixture.detectChanges();
    });

    afterEach(() => {
        mockHttp.verify();
    });

    function fillForm() {
        component.contactMessage.setValue({
            name: 'Test Name',
            email: 'test@example.com',
            message: 'Test message',
            privacy: true,
            website: ''
        });
        component.contactMessage.markAsDirty();
    }

    it('should create', () => {
        expect(component).toBeTruthy();
    });

    it('should call sendForm when the form is submitted', () => {
        const sendForm = vi.spyOn(component, 'sendForm');
        const form = fixture.debugElement.query(By.css('form'));
        form.triggerEventHandler('submit', new SubmitEvent('submit'));
        expect(sendForm).toHaveBeenCalledTimes(1);
    });

    it('should hide the dialog when it emits closed', () => {
        component.submitSuccess.set(true);
        fixture.detectChanges();
        const dialog = fixture.debugElement.query(By.directive(ContactDialogComponent));
        dialog.triggerEventHandler('closed');
        fixture.detectChanges();
        expect(component.submitSuccess()).toBe(false);
        expect(fixture.debugElement.query(By.directive(ContactDialogComponent))).toBeNull();
    });

    it('should have 4 error messages when form is invalid and focus is set to the first invalid field', () => {
        const firstInvalidField = fixture.nativeElement.querySelector('input.ng-invalid, textarea.ng-invalid');
        component.sendForm();
        fixture.detectChanges();
        for (const id of ['name', 'email', 'message', 'privacy']) {
            const field = fixture.nativeElement.querySelector(`#${id}`).getAttribute('aria-invalid');
            expect(field).toBe('true');
        }
        expect(fixture.nativeElement.querySelectorAll('.error-message').length).toBe(4);
        expect(component.errorName()).toBe(true);
        expect(component.errorEmail()).toBe(true);
        expect(component.errorText()).toBe(true);
        expect(component.errorPrivacy()).toBe(true);
        expect(document.activeElement).toBe(firstInvalidField);
    });

    it('should submit the form successfully when valid', () => {
        fillForm();
        component.sendForm();
        component.sendForm();
        const req = mockHttp.expectOne(component.post.endPoint);
        expect(req.request.method).toBe('POST');
        req.flush('ok');
        fixture.detectChanges();
        expect(fixture.nativeElement.querySelector('dialog')).toBeTruthy();
    });

    it('should alert the user when the form submission fails', () => {
        fillForm();
        component.sendForm();
        const req = mockHttp.expectOne(component.post.endPoint);
        req.flush('error', { status: 500, statusText: 'Server Error' });
        fixture.detectChanges();
        const error = fixture.nativeElement.querySelector('.error-message');
        expect(error).toBeTruthy();
    });

    it('should not send mail when mailTest is true', () => {
        component.mailTest = true;
        fillForm();
        component.sendForm();
        mockHttp.expectNone(component.post.endPoint);
        fixture.detectChanges();
        expect(fixture.nativeElement.querySelector('dialog')).toBeTruthy();
    });

    it.each(['Müller-Schmidt', 'José', "O'Brien", "'t Hooft"])('should accept the name %s', (name) => {
        component.contactMessage.controls.name.setValue(name);
        expect(component.contactMessage.controls.name.valid).toBe(true);
    });

    it.each(['<div>', '<script>', '<img src=x onerror=alert(1)>', 'Jan123', '-.-'])('should reject the name %s', (name) => {
        component.contactMessage.controls.name.setValue(name);
        expect(component.contactMessage.controls.name.valid).toBe(false);
    });
});
