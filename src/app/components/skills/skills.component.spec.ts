import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SkillsComponent } from './skills.component';

describe('SkillsComponent', () => {
  let component: SkillsComponent;
  let fixture: ComponentFixture<SkillsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SkillsComponent]
    })
      .compileComponents();

    fixture = TestBed.createComponent(SkillsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should open "continue skills" when hover or focus', () => {
    const box = fixture.nativeElement.querySelector('.continue');
    const icon = box.querySelector('img');
    const active = "assets/icons/skills/continually-learning.png";
    const normal = "assets/icons/skills/continually-learning-orange.png";
    expect(icon.getAttribute('src')).toBe(normal);
    box.dispatchEvent(new Event('mouseenter'));
    fixture.detectChanges();
    expect(icon.getAttribute('src')).toBe(active);
    box.dispatchEvent(new Event('mouseleave'));
    fixture.detectChanges();
    expect(icon.getAttribute('src')).toBe(normal);
    box.dispatchEvent(new Event('focusin'));
    fixture.detectChanges();
    expect(icon.getAttribute('src')).toBe(active);
    box.dispatchEvent(new Event('focusout'));
    fixture.detectChanges();
    expect(icon.getAttribute('src')).toBe(normal);
  });

  it('should scroll to contact section', () => {
    const contactButton = fixture.nativeElement.querySelector('.bottom-skill .primary');
    const scrollSpy = vi.spyOn(component.scroll, 'scrollTo').mockImplementation(() => { });
    contactButton.dispatchEvent(new Event('click'));
    expect(scrollSpy).toHaveBeenCalledWith('contact');
  });
});
