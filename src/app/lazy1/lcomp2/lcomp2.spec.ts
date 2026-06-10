import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Lcomp2 } from './lcomp2';

describe('Lcomp2', () => {
  let component: Lcomp2;
  let fixture: ComponentFixture<Lcomp2>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Lcomp2]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Lcomp2);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
