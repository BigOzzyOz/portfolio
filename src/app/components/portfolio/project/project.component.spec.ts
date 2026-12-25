import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProjectComponent } from './project.component';

describe('ProjectComponent', () => {
  let component: ProjectComponent;
  let fixture: ComponentFixture<ProjectComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProjectComponent]
    })
      .compileComponents();

    fixture = TestBed.createComponent(ProjectComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('project', {
      name: 'Test',
      technologies: ['HTML', 'CSS', 'JavaScript'],
      description: { 'en': 'Test description', 'de': 'Testbeschreibung' },
      link: 'https://www.example.com',
      gitLink: 'https://www.github.com',
      img: '/src/assets/test-image.png'
    });
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should link to the live project', () => {
    const link = fixture.nativeElement.querySelector('a.primary');
    expect(link.getAttribute('href')).toBe('https://www.example.com');
  });

  it('should link to the GitHub repository', () => {
    const link = fixture.nativeElement.querySelector('a.secondary');
    expect(link.getAttribute('href')).toBe('https://www.github.com');
  });

  it('should display the project name', () => {
    const name = fixture.nativeElement.querySelector('h3');
    expect(name.textContent).toBe('Test');
  });

  it('should display the project description', () => {
    component.ls.current.set('en');
    fixture.detectChanges();
    const description = fixture.nativeElement.querySelector('.description');
    expect(description.textContent).toBe('Test description');
  });

  it('should display the project technologies', () => {
    const technologies = fixture.nativeElement.querySelector('.tech');
    expect(technologies.textContent).toBe('HTML | CSS | JavaScript');
  });

  it('should display the project image', () => {
    const img = fixture.nativeElement.querySelector('img');
    expect(img.getAttribute('src')).toBe('/src/assets/test-image.png');
  });

  it('should not display buttons if disabled', () => {
    fixture.componentRef.setInput('disabled', true);
    fixture.detectChanges();
    const primaryButton = fixture.nativeElement.querySelector('a.primary');
    const secondaryButton = fixture.nativeElement.querySelector('a.secondary');
    expect(primaryButton).toBeNull();
    expect(secondaryButton).toBeNull();
  });
});
