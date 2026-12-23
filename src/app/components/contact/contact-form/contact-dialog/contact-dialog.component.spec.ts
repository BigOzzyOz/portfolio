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

  it('should report when it is closed by clicking OK', () => {
    let closed = false;
    component.closed.subscribe(() => closed = true);
    fixture.nativeElement.querySelector('button').click();
    expect(closed).toBeTrue();
  });

  it('should report when it is closed by clicking outside', () => {
    let closed = false;
    component.closed.subscribe(() => closed = true);
    document.body.click();
    expect(closed).toBeTrue();
  });

  it('should report when it is closed by pressing Escape', () => {
    let closed = false;
    component.closed.subscribe(() => closed = true);
    const event = new KeyboardEvent('keydown', { key: 'Escape' });
    document.dispatchEvent(event);
    expect(closed).toBeTrue();
  });
});