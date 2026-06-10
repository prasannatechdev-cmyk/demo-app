import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Lcomp1 } from './lcomp1';

describe('Lcomp1', () => {
  let component: Lcomp1;
  let fixture: ComponentFixture<Lcomp1>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Lcomp1]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Lcomp1);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
