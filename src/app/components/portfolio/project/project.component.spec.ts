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
      link: 'www.example.com',
      gitLink: 'www.github.com',
      img: '/src/assets/test-image.png'
    });
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
