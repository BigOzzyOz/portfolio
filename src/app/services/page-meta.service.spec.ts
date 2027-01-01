import { TestBed } from '@angular/core/testing';
import { provideRouter, Router, TitleStrategy } from '@angular/router';
import { routes } from '../app.routes';
import { LanguageService } from './language.service';
import { PageMetaService } from './page-meta.service';

describe('PageMetaService', () => {
  let ls: LanguageService;
  let router: Router;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter(routes),
        { provide: TitleStrategy, useExisting: PageMetaService }
      ]
    });
    ls = TestBed.inject(LanguageService);
    router = TestBed.inject(Router);
  });

  it('should set title and language for the current page', async () => {
    ls.setLanguage('de');
    await router.navigateByUrl('/imprint');
    TestBed.tick();
    expect(document.title).toBe('Impressum | Jan Holtschke');
    expect(document.documentElement.lang).toBe('de');
  });

  it('should update the title when the language changes', async () => {
    ls.setLanguage('de');
    await router.navigateByUrl('/privacy');
    TestBed.tick();
    ls.setLanguage('en');
    TestBed.tick();
    expect(document.title).toBe('Privacy Policy | Jan Holtschke');
    expect(document.documentElement.lang).toBe('en');
  });

  it('should use the home title when the route has no title', async () => {
    await router.navigateByUrl('/privacy');
    TestBed.tick();
    const service = TestBed.inject(PageMetaService);
    vi.spyOn(service, 'buildTitle').mockReturnValue(undefined);

    service.updateTitle(router.routerState.snapshot);
    TestBed.tick();

    expect(document.title).toBe('Jan Holtschke | Fullstack Developer');
  });

  it('should create or update the canonical link tag', async () => {
    await router.navigateByUrl('/imprint');
    TestBed.tick();
    const link = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement;
    expect(link).toBeTruthy();
    expect(link.getAttribute('href')).toBe('https://jan-holtschke.de/imprint');
    await router.navigateByUrl('/privacy');
    TestBed.tick();
    const linkPrivacy = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement;
    expect(linkPrivacy).toBeTruthy();
    expect(linkPrivacy.getAttribute('href')).toBe('https://jan-holtschke.de/privacy');
    await router.navigateByUrl('/');
    TestBed.tick();
    const linkHome = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement;
    expect(linkHome).toBeTruthy();
    expect(linkHome.getAttribute('href')).toBe('https://jan-holtschke.de/');
    expect(document.querySelectorAll('link[rel="canonical"]').length).toBe(1);
  });
});