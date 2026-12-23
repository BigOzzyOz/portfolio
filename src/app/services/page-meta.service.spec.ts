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
});