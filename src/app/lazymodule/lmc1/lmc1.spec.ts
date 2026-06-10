import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Lmc1 } from './lmc1';

describe('Lmc1', () => {
  let component: Lmc1;
  let fixture: ComponentFixture<Lmc1>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Lmc1]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Lmc1);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
