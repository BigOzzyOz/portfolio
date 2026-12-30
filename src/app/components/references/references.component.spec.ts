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

  it('should change paused() after togglePaused() is called or clicked', () => {
    const initialPaused = component.paused();
    const toggleButton = fixture.nativeElement.querySelector('.pause');
    component.togglePaused();
    expect(component.paused()).toBe(!initialPaused);
    toggleButton.click(2);
    expect(component.paused()).toBe(initialPaused);
  });

  it('should not change targetIndex if animate is true', () => {
    component.animate.set(true);
    const initialTargetIndex = component.targetIndex();
    component.click(2)
    expect(component.targetIndex()).toBe(initialTargetIndex);
  });
});

describe('ReferencesComponent timers', () => {
  let component: ReferencesComponent;
  let fixture: ComponentFixture<ReferencesComponent>;

  beforeEach(() => {
    vi.useFakeTimers();
    fixture = TestBed.createComponent(ReferencesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('should change targetIndex after a delay when animate is true', () => {
    let refIndex = component.currentRefIndex();
    const lastDot = fixture.nativeElement.querySelectorAll('.dot')[2];
    lastDot.click();
    fixture.detectChanges();
    const images = fixture.nativeElement.querySelectorAll('.ref-img img');
    expect(images[2].classList).toContain('animate');
    expect(images[1].classList).not.toContain('animate');
    expect(component.animate()).toBe(true);
    expect(component.currentRefIndex()).toBe(0);
    vi.advanceTimersByTime(1450);
    expect(component.currentRefIndex()).toBe(2);
  });

  it('should change currentRefIndex when clicking arrows', () => {
    const initialRefIndex = component.currentRefIndex();
    const prevArrow = fixture.nativeElement.querySelector('.arrow-reverse');
    const nextArrow = fixture.nativeElement.querySelector('.arrow');
    expect(initialRefIndex).toBe(0);
    prevArrow.click();
    expect(component.animate()).toBe(true);
    prevArrow.click();
    vi.advanceTimersByTime(1450);
    fixture.detectChanges();
    expect(component.animate()).toBe(false);
    expect(component.currentRefIndex()).toBe(initialRefIndex + 2);
    nextArrow.click();
    expect(component.animate()).toBe(true);
    nextArrow.click();
    vi.advanceTimersByTime(1450);
    fixture.detectChanges();
    expect(component.currentRefIndex()).toBe(initialRefIndex);
  });

  it('should start stop the animation', () => {
    const refIndex = component.currentRefIndex();
    component.paused.set(true);
    expect(component.paused()).toBe(true);
    component.togglePaused();
    expect(component.paused()).toBe(false);
    expect(component.currentRefIndex()).toBe(refIndex);
    vi.advanceTimersByTime(15000);
    vi.advanceTimersByTime(1450);
    expect(component.currentRefIndex()).toBe(refIndex + 1);
    component.togglePaused();
    expect(component.paused()).toBe(true);
    vi.advanceTimersByTime(50000);
    expect(component.currentRefIndex()).toBe(refIndex + 1);
    expect(component.paused()).toBe(true);
  });


});