import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TestComponent1 } from './test-component1';

describe('TestComponent1', () => {
  let component: TestComponent1;
  let fixture: ComponentFixture<TestComponent1>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TestComponent1]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TestComponent1);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
