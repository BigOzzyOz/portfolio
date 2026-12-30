import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ImprintComponent } from './imprint.component';
import { LanguageService } from '../../services/language.service';

describe('ImprintComponent', () => {
  let component: ImprintComponent;
  let fixture: ComponentFixture<ImprintComponent>;
  let ls: LanguageService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ImprintComponent]
    })
      .compileComponents();

    fixture = TestBed.createComponent(ImprintComponent);
    component = fixture.componentInstance;
    ls = TestBed.inject(LanguageService);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should be english', () => {
    ls.setLanguage('en');
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('h1').textContent).toContain('Legal Notice');
  });

  it('should be german', () => {
    ls.setLanguage('de');
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('h1').textContent).toContain('Impressum');
  });
});
