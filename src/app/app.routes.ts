import { Routes } from '@angular/router';
// import { Home } from './home/home';
// import { About } from './about/about';
// import { Contact } from './contact/contact';
// import { Notfound } from './notfound/notfound';
// import { Footer } from './footer/footer';
// import { Users } from './users/users';
// import { Usercard } from './usercard/usercard';
// import { Notfound } from './notfound/notfound';
// import { Header } from './header/header';
// import { findIndex } from 'rxjs';
import { App } from './app';
import { Home } from './home/home';
import { About } from './about/about';
import { Contact } from './contact/contact';
import { Hooks } from './hooks/hooks';
import { Rxjs } from './rxjs/rxjs';
import { BehaviorsubjectHome } from './behaviorsubject-home/behaviorsubject-home';
import { BehaviorsubjectProducts } from './behaviorsubject-products/behaviorsubject-products';
// import { ReactiveFormsModule } from '@angular/forms';
// import { Login } from './login/login';
// import { provideHttpClient } from '@angular/common/http';
// import { authGuard } from './auth-guard';
// import { Body } from './body/body';
// import { UserService } from './user-service';

 
export const  approutes :Routes= [
  
  //  { path:'', component:Home},  
  //  { path:'',component:Home},
  //  { path:'users',component:Users},
  //  { path:'usercard/:id/:name',component:Usercard},
  //  { path:'contact',component:Contact},
  //  { path:'history/:username/:id',component:Home},
  //  { path:'**', component: Notfound} 
  //  { path:'about',component:About}, 
  //  { path:'foots/:id',component:Footer} 
  //  { path:'',component:Home},
  //  { path:'about',component:About},
  //  { path:'contact',component:Contact},
   
//   { path:'users',component:Users,
//   children:[
//   { path:'about', component:About},
//   { path:'contact',component:Contact}
//  ]
// }, 
  // { path:'users',component:Users},

  // { path:'about',component:About},
  
  // { path:'login', component:Login },

  // { path:'usercard',component:Usercard},

  // { path:'home',component:Home,
  //   children:
  //   [
  //     { path:'users',component:Users},
  //     { path:'about',component:About}
  //   ]
  // },

  // { path:"contact",component:Contact,
  //   children:
  //   [
  //     { path:"footer",component:Footer},
  //     { path:"usercard",component:Usercard}
  //   ]
  // },
  //  { path:"home",component:Home},
  // {path:'login',component:Login},
  // { path:'contact',component:Contact,canActivate:[authGuard] },
  // { path: '', redirectTo: 'login', pathMatch: 'full' },
  
  // { path:'',component:Home},
  // { path:'body',component:Body},    
  // { path:'contact',component:Contact},
  //   { path:'footer',component:Footer},
  //   { path:'usercard',component:Usercard},
  //   { path:'header',component:Header}
  // { path:'**',component:Notfound},
  // { path:'**',component:Notfound},


//---------lazy loading----------

  // { path:"",component:Home},
  // { path:"lazyc1" ,
  //   loadChildren:()=>
  //   import('./lazy1/lazy1-module').then(m=>m.Lazy1Module)
  // } 


  // {
  //   path:"", component:Home
  // },
  // {
  //   path:"lazymodule",
  //   loadChildren:()=>
  //     import('./lazymodule/lazymodule-module').then(m=>m.LazymoduleModule)
  // }
  
// ---------hooks------------
// {
//   path:"hooks" , component:Hooks
// },
// {
//   path:"about" , component:About
// },
// {
//   path:"contact" , component:Contact
// }

// ------behaviour subject-----------

{
  path:"" , component:BehaviorsubjectHome , pathMatch:"full"
},
{
  path:"products" , component:BehaviorsubjectProducts
},






]



