import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Lmc1 } from './lmc1/lmc1';
import { Lmc2 } from './lmc2/lmc2';

const routes: Routes = [
  {
    path:"", component:Lmc1
  },
  {
    path:"LM",component:Lmc2
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class LazymoduleRoutingModule { }
