import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SkillsassessmentComponent } from './skillsassessment.component';

describe('SkillsassessmentComponent', () => {
  let component: SkillsassessmentComponent;
  let fixture: ComponentFixture<SkillsassessmentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SkillsassessmentComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SkillsassessmentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
