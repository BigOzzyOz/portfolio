import { TestBed } from '@angular/core/testing';

import { LanguageService } from './language.service';

describe('LanguageServiceService', () => {
  let service: LanguageService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    sessionStorage.clear();
  });

  afterEach(() => {
    vi.restoreAllMocks();
    sessionStorage.clear();
  });

  it('should be created', () => {
    service = TestBed.inject(LanguageService);
    expect(service).toBeTruthy();
  });

  it('should use German for German browsers', () => {
    vi.spyOn(navigator, 'languages', 'get').mockReturnValue(['de-DE', 'en']);
    service = TestBed.inject(LanguageService);
    expect(service.language).toBe('de');
  });

  it('should use navigator.language when navigator.languages is missing and do not use foreign languages', () => {
    vi.spyOn(navigator, 'languages', 'get').mockReturnValue(undefined as unknown as readonly string[]);
    vi.spyOn(navigator, 'language', 'get').mockReturnValue('fr-FR');
    service = TestBed.inject(LanguageService);
    expect(service.language).toBe('en');
  });
});
