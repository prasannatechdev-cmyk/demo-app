import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Lcomp1 } from './lcomp1/lcomp1';
import { Lcomp2 } from './lcomp2/lcomp2';

const routes: Routes = [
  {
    path : "" , component:Lcomp1
  },
  {
    path : "comp", component:Lcomp2
  }

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class Lazy1RoutingModule { }
