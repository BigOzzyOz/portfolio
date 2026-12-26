import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FooterComponent } from './footer.component';
import { provideRouter, Router, RouterLink, TitleStrategy } from '@angular/router';
import { routes } from '../../app.routes';
import { PageMetaService } from '../../services/page-meta.service';

describe('FooterComponent', () => {
  let component: FooterComponent;
  let fixture: ComponentFixture<FooterComponent>;
  let router: Router;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [
        provideRouter(routes),
        { provide: TitleStrategy, useExisting: PageMetaService }
      ],
      imports: [FooterComponent, RouterLink]
    })
      .compileComponents();

    router = TestBed.inject(Router);
    fixture = TestBed.createComponent(FooterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
