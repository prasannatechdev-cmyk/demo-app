import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TestComponent1 } from './test-component1/test-component1';



@NgModule({
  declarations: [],  // components,directives
  imports: [TestComponent1,
    CommonModule
  ]
  // exports:[TestComponent1]
})
export class TestModule { }
