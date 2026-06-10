import { AfterContentChecked, AfterContentInit, AfterViewChecked, AfterViewInit, Component, DoCheck, OnChanges, OnInit, SimpleChanges, ViewChild, viewChild } from '@angular/core';
import { Crud } from './crud/crud';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Usercard } from './usercard/usercard';
import { List } from './list/list';
import { Forms } from './forms/forms';
import { About } from './about/about';
import { Directive } from './directive/directive';
import { TestComponent1 } from './test/test-component1/test-component1';
import { Lazy1Module } from './lazy1/lazy1-module';
import { Home } from './home/home';
import { RouterLink, RouterOutlet } from '@angular/router';
import { Lcomp1 } from './lazy1/lcomp1/lcomp1';
import { Lcomp2 } from './lazy1/lcomp2/lcomp2';
import { Hooks } from './hooks/hooks';
import { Contact } from './contact/contact';
import { Rxjs } from './rxjs/rxjs';
import { SubjectTodoform } from './subject-todoform/subject-todoform';
import { SubjectTodolist } from './subject-todolist/subject-todolist';
import { BehaviorsubjectHome } from './behaviorsubject-home/behaviorsubject-home';
import { BehaviorsubjectProducts } from './behaviorsubject-products/behaviorsubject-products';
import { of, take } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { Ngrx } from './ngrx/ngrx';
import { Store, StoreModule } from '@ngrx/store';
import { AppState } from './statemodel';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Ngrx,BehaviorsubjectHome, BehaviorsubjectProducts, SubjectTodoform, SubjectTodolist, Rxjs, RouterLink, Hooks, About, Contact, Lcomp1, Lcomp2, RouterOutlet, Home, TestComponent1, Directive, Forms, List, Usercard, Crud, FormsModule, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App{


  // ----------ngOnchange-------
  // pdata="Hii hello";
  // constructor(){}


  // ----------ngOnInit-------
  // ondata="App Data";
  // constructor(){}


  //---------ngDocheck---------

  // mobile=""

  // mlist=[
  //   "OPPO A74",
  //   "Redmi",
  //   "Samsung",
  //   "Samsung",
  //   "IQOO"
  // ];

  // addmobile(){
  //   // // let nlist=this.mlist;
  //   this.mlist.push(this.mobile);
  //   // //this.mlist=[...this.mlist,this.mobile]
  //   this.mobile="";
  //   //// this.mlist=nlist;
  // }


  // ngDoCheck(): void {
  //   console.log("parent docheck called");
  // }


  // ---------ngAfterViewInit and ngAfterViewChecked--------------

  // @ViewChild('h') hele:any;

  // ngAfterViewInit():void{
  //   console.log(this.hele);
  //   console.log("afterviewinit called");
  // }
  // //ngOnInit(): void {
  // //   console.log(this.hele);
  // //  console.log("onInit called");
  // // }
  // //ngAfterViewChecked():void{
  // //  console.log("afterviewchecked called");
  // //}


  // // ngOnChanges(changes: SimpleChanges): void {
  // //  console.log("Onchanges called");
  // //}


  // counter=0;
  // updateCounter(){
  //   this.counter++;
  // }

  // -------ngAfterContentInit  and ngAfterContentChecked() (used in child component when content projects from parent to child)--------------

  //   wish="hello";
  //   i=1;
  //   increment(){
  //     this.i++;
  //   }

  //   ngAfterContentInit(): void {
  //   console.log("ngAfterContentInit called");
  // }

  // ngAfterContentChecked(): void {
  //   console.log("ngAfterContentChecked called");
  // }

  // <!-- ------------ngOnDestroy-------------- -->

















  // greet="**hello";
  //   clients=['client1','client2','client3','client4'];
  //   employees=['employee1','employee2','employee3','employee4'];

  //   login=false;

  //   show(sf:any,s:any,grp:any){
  //     console.log(sf);
  //     console.log(s);
  //     console.log(grp);
  //   }


  // submit(form:any){
  //   console.log(form)
  // }

  // show=true;


// ---------------- HTTP interceptors ------------------------
  // constructor(private http:HttpClient){}

  // ngOnInit():void{
  //   console.log("HTTP Interceptors")
  //  this.http.post('https://fakestoreapi.com/oducts',{name:"ms"}).subscribe(

  //   (data)=>{
  //     console.log(data)}
  //  )
  // //  console.log("HTTP Interceptors")

  // }


  // Inside Console In network, select Fetch/XHR and select name products...
  // then inside it will have "Request Headers" 
  // which mean the requests which we send in frontend
  // to show method as "POST" in Request Method in console."" this.http.post('https://fakestoreapi.com/products',{}).subscribe(...."


  // constructor(private http: HttpClient) { }
  // ngOnInit(): void {
  //   this.http.post('https://jsonplaceholder.typicode.com/users', { title: "sample" }).subscribe(
  //     (data) => { console.log(data) }
  //   )
  // }




// *************** select ********************


user:any;

constructor(private store:Store<{ user: AppState} >){
this.store.select('user').subscribe(
  data=>{
    this.user=data;
    console.log(this.user)
  }
)

}


// user:any;

// constructor(private store: Store<any>) {
//   this.store.select('user').subscribe(data => {
//     this.user = data;
//   });
// }








}




