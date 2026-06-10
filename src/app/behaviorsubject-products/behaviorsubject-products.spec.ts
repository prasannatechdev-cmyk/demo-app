import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BehaviorsubjectProducts } from './behaviorsubject-products';

describe('BehaviorsubjectProducts', () => {
  let component: BehaviorsubjectProducts;
  let fixture: ComponentFixture<BehaviorsubjectProducts>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BehaviorsubjectProducts]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BehaviorsubjectProducts);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
