import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ContactDialogComponent } from './contact-dialog.component';

describe('ContactDialogComponent', () => {
    let component: ContactDialogComponent;
    let fixture: ComponentFixture<ContactDialogComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [ContactDialogComponent]
        })
            .compileComponents();

        fixture = TestBed.createComponent(ContactDialogComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });

    it('should focus "okay" button when dialog is shown', () => {
        const okButton: HTMLButtonElement = fixture.nativeElement.querySelector('button');
        expect(document.activeElement).toBe(okButton);
    });

    it('should close dialog when OK button is clicked', () => {
        let dialog = fixture.nativeElement.querySelector('dialog');
        expect(dialog.open).toBe(true);
        fixture.nativeElement.querySelector('button').click();
        expect(dialog.open).toBe(false);
    });

    it('should emit closed event when dialog is closed by any means', () => {
        let closed = false;
        component.closed.subscribe(() => closed = true);
        const dialogElement: HTMLDialogElement = fixture.nativeElement.querySelector('dialog');
        dialogElement.dispatchEvent(new Event('close'));
        expect(closed).toBe(true);
    });
});
