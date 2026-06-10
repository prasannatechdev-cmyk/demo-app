import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SubjectTodoform } from './subject-todoform';

describe('SubjectTodoform', () => {
  let component: SubjectTodoform;
  let fixture: ComponentFixture<SubjectTodoform>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SubjectTodoform]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SubjectTodoform);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
