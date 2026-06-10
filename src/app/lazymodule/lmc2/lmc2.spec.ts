import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Lmc2 } from './lmc2';

describe('Lmc2', () => {
  let component: Lmc2;
  let fixture: ComponentFixture<Lmc2>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Lmc2]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Lmc2);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
