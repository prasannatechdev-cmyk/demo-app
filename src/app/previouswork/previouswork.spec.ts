import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Previouswork } from './previouswork';

describe('Previouswork', () => {
  let component: Previouswork;
  let fixture: ComponentFixture<Previouswork>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Previouswork]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Previouswork);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
