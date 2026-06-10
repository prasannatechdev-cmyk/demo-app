import { Component, NgModule } from '@angular/core';
import { createAction, props, Store, StoreModule } from '@ngrx/store';
import { updateEmail, updateMobile, updateName } from '../action';

@Component({
  selector: 'app-ngrx',
  imports: [],
  templateUrl: './ngrx.html',
  styleUrl: './ngrx.css'
})
export class Ngrx {


// // *************** select ********************


// user:any;

// constructor(private store:Store<any>){
// store.select('user').subscribe(
//   data=>{
//     this.user=data;
//     console.log(this.user)
//   }
// )

// }





// *********************Dispatch********************

//   constructor(private store:Store<any>){}

// updateName(input:any){

//   //******** action (is an object, it has type,payload)**********
//  this.store.dispatch({type:'name-edit',payload:input.value})
//  input.value="";
// }

// updateEmail(input:any){
//  this.store.dispatch({type:'email-edit',payload:input.value})
//  input.value="";
// }

// updateMobile(input:any){
//  this.store.dispatch({type:'mobile-edit',payload:input.value})
//  input.value="";
// } 




//below is using createReducer and createAction methods

// editName(input:any){

//   console.log(updateName({name:input.value}));
//   //******** action (is an object, it has type,payload)**********
//  this.store.dispatch(updateName({name:input.value}))
//  input.value="";
// }

// editEmail(input:any){
//  this.store.dispatch(updateEmail({email:input.value}))
//  input.value="";
// }

// editMobile(input:any){
//  this.store.dispatch(updateMobile({mobile:+input.value}))
//  input.value="";
// } 


//The above is the basic approach, but realtime example is,

// createAction and createReducer are 2 methods 
// createAction --> it takes 2 arguments.
// 1 is  type ex: 'name-edit' (to which type an action should be performed) 
// 2 is value (to edit that it requires some value,there is one function named "props()", we need to call it.
// need not to give any input, just it has one thing that is "generix" and '< >' are generix symbols. but should pass it as an object.
// Here we have to define the type which is passed)




//**************** Action Creator ******************/

// instead of writing " {type:'name-edit',payload:input.value} " this object, here we have to call the function which we have created and input to this is the value of that input field

// editName(input:any){

//   console.log(updateName({name:input.value}));
//   //******** action (is an object, it has type,payload)**********
//  this.store.dispatch(updateName({name:input.value}))
//  input.value="";
// }

// editEmail(input:any){
//  this.store.dispatch(updateEmail({email:input.value}))
//  input.value="";
// }

// editMobile(input:any){
//  this.store.dispatch(updateMobile({mobile:+input.value}))
//  input.value="";
// } 






// {type:'name-edit',payload:input.value}
// the above line is an action which is in the form of an object,
// so now we should create it as an action using "action creator"
// for that we need to create a function and that function should create as above line





// create model/interface for state
// it is about how to create a model to the data which is in the application


 constructor(private store: Store) {}

  updateName(input: HTMLInputElement) {
    this.store.dispatch(updateName({ name: input.value }));
    input.value = '';
  }

  updateEmail(input: HTMLInputElement) {
    this.store.dispatch(updateEmail({ email: input.value }));
    input.value = '';
  }

  updateMobile(input: HTMLInputElement) {
    this.store.dispatch(updateMobile({ mobile: Number(input.value) }));
    input.value = '';
  }













  
}





















