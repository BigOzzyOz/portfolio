import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FooterComponent } from './footer.component';
import { provideRouter, TitleStrategy } from '@angular/router';
import { routes } from '../../app.routes';
import { PageMetaService } from '../../services/page-meta.service';
import { LanguageService } from '../../services/language.service';

describe('FooterComponent', () => {
  let component: FooterComponent;
  let fixture: ComponentFixture<FooterComponent>;
  let ls: LanguageService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [
        provideRouter(routes),
        { provide: TitleStrategy, useExisting: PageMetaService }
      ],
      imports: [FooterComponent]
    })
      .compileComponents();

    fixture = TestBed.createComponent(FooterComponent);
    component = fixture.componentInstance;
    ls = TestBed.inject(LanguageService);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should change language and update content', () => {
    const footerParagraph: NodeListOf<HTMLAnchorElement> = fixture.nativeElement.querySelectorAll('.bottom-footer a')
    expect(footerParagraph.length).toBe(2);
    ls.setLanguage('en');
    fixture.detectChanges();
    expect(footerParagraph[0].textContent).toBe('Legal Notice');
    expect(footerParagraph[1].textContent).toBe('Privacy Policy');

    ls.setLanguage('de');
    fixture.detectChanges();
    expect(footerParagraph[0].textContent).toBe('Impressum');
    expect(footerParagraph[1].textContent).toBe('Datenschutzerklärung');
  });

  it('should have two links', () => {
    const footerParagraph: NodeListOf<HTMLAnchorElement> = fixture.nativeElement.querySelectorAll('.bottom-footer a')
    expect(footerParagraph.length).toBe(2);
    expect(footerParagraph[0].href).toContain('imprint');
    expect(footerParagraph[1].href).toContain('privacy');
  });

  it('should navigate to top if arrow is clicked', () => {
    const arrow: HTMLElement = fixture.nativeElement.querySelector('.back-to-top');
    const scrollSpy = vi.spyOn(component.scroll, 'scrollTo').mockImplementation(() => { });
    arrow.click();
    expect(scrollSpy).toHaveBeenCalledWith('home', 120);
  });

  it('should display the current year', () => {
    const yearSpan: HTMLElement = fixture.nativeElement.querySelector('.top-footer span');
    expect(yearSpan.textContent).toContain(new Date().getFullYear().toString());
  });
});
