import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReferencesComponent } from './references.component';

describe('ReferencesComponent', () => {
  let component: ReferencesComponent;
  let fixture: ComponentFixture<ReferencesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReferencesComponent]
    })
      .compileComponents();

    fixture = TestBed.createComponent(ReferencesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should change paused() after togglePaused() is called', () => {
    const initialPaused = component.paused();
    component.togglePaused();
    expect(component.paused()).toBe(!initialPaused);
  });

  it('should not change targetIndex if animate is true', () => {
    component.animate.set(true);
    const initialTargetIndex = component.targetIndex();
    component.click(2)
    expect(component.targetIndex()).toBe(initialTargetIndex);
  });

});
