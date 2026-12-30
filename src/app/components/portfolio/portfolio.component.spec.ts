import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PortfolioComponent } from './portfolio.component';
import { Project } from '../../interfaces/project';


let component: PortfolioComponent;
let fixture: ComponentFixture<PortfolioComponent>;

describe('PortfolioComponent', () => {


  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PortfolioComponent]
    })
      .compileComponents();

    fixture = TestBed.createComponent(PortfolioComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

});

describe('PortfolioComponent with test projects', () => {
  const createProject = (name: string): Project => ({
    name,
    technologies: ['tech'],
    description: { de: 'deutsch', en: 'english' },
    link: '',
    gitLink: '',
    img: ''
  });

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PortfolioComponent]
    })
      .compileComponents();

    fixture = TestBed.createComponent(PortfolioComponent);
    component = fixture.componentInstance;

  });

  it('should generate just one h3', () => {
    component.projectService = {
      'doneProjects': [],
      'currentProjects': [],
      'futureProjects': [],
      'outdatedProjects': []
    }
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const h3Elements = compiled.querySelectorAll('.portfolio > h3');
    expect(h3Elements.length).toBe(1);
  });

  it('should generate multiple h3 elements', () => {
    component.projectService = {
      'doneProjects': [createProject('Project 1'), createProject('Project 5')],
      'currentProjects': [createProject('Project 2')],
      'futureProjects': [createProject('Project 3')],
      'outdatedProjects': [createProject('Project 4')]
    }
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const h3Elements = compiled.querySelectorAll('.portfolio > h3');
    const appProjects = compiled.querySelectorAll('.portfolio app-project');
    expect(h3Elements.length).toBe(3);
    expect(appProjects.length).toBe(4);
  });
});
