import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SubjectTodolist } from './subject-todolist';

describe('SubjectTodolist', () => {
  let component: SubjectTodolist;
  let fixture: ComponentFixture<SubjectTodolist>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SubjectTodolist]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SubjectTodolist);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
