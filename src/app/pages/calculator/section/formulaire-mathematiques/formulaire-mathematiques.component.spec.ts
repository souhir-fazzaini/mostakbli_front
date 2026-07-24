import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormulaireMathematiquesComponent } from './formulaire-mathematiques.component';

describe('FormulaireMathematiquesComponent', () => {
  let component: FormulaireMathematiquesComponent;
  let fixture: ComponentFixture<FormulaireMathematiquesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FormulaireMathematiquesComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormulaireMathematiquesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
