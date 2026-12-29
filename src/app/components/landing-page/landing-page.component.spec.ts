import { ComponentFixture, TestBed } from '@angular/core/testing';
import { vi } from 'vitest';
import { LandingPageComponent } from './landing-page.component';

describe('LandingPageComponent', () => {
  let component: LandingPageComponent;
  let fixture: ComponentFixture<LandingPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LandingPageComponent]
    })
      .compileComponents();

    fixture = TestBed.createComponent(LandingPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should scroll to contact section', () => {
    const contactButton = fixture.nativeElement.querySelector('.hero-text-container .primary');
    const scrollSpy = vi.spyOn(component.scroll, 'scrollTo').mockImplementation(() => { });
    contactButton.dispatchEvent(new Event('click'));
    expect(scrollSpy).toHaveBeenCalled();
  });
});
