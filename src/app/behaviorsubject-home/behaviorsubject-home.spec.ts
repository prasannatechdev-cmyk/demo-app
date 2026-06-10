import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BehaviorsubjectHome } from './behaviorsubject-home';

describe('BehaviorsubjectHome', () => {
  let component: BehaviorsubjectHome;
  let fixture: ComponentFixture<BehaviorsubjectHome>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BehaviorsubjectHome]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BehaviorsubjectHome);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
