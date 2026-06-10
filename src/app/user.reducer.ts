// import { createReducer } from '@ngrx/store';

import { createReducer, on } from "@ngrx/store"
import { updateEmail, updateMobile, updateName, updateUsers } from "./action"
import { AppState } from "./statemodel"

// export const initialUserState = {
//   name: 'Guest'
// };

// export const userReducer = createReducer(
//   initialUserState
// );

// *************** store ********************

// let initialstate={
//     name:"",
//     email:"",
//     mobile: ""
// }

// // *************** reducer ********************
// export function userReducer(state=initialstate,action:any){

// switch(action.type){
//     case 'name-edit':
//       return { ...state,name:action.payload }  // ...state  -->3 dots means, to let the original state be as it is, that is original state should not change  
//     case 'email-edit':
//       return { ...state,email:action.payload }
//     case 'mobile-edit':
//       return { ...state,mobile:action.payload }  
//     default: 
//       return state
//     }  
// }



//  below is using createReducer and createAction methods 

// below "interface concept" is to have structure for state
// export interface UserState {
//   name: string;
//   email: string;
//   mobile: number | null;
// }

// export const initialstate: UserState = {
//   name: '',
//   email: '',
//   mobile: null
// };





// export const userReducer= createReducer(initialstate,
//   on(updateName,(state,data)=>({...state,name:data.name})),         //can also write as ----> on(updateName,(state,{name})=>({...state,name:name})),
//    on(updateEmail,(state,data)=>({...state,email:data.email})),
//     on(updateMobile,(state,data)=>({...state,mobile:data.mobile}))
// )






//**************** Action creators *************

// let initialstate={
//     name:"",
//     email:"",
//     mobile: ""
// }

// // *************** reducer ********************
// export function userReducer(state=initialstate,action:any){

// switch(action.type){
//     case 'name-edit':
//       return { ...state,name:action.payload }  // ...state  -->3 dots means, to let the original state be as it is, that is original state should not change  
//     case 'email-edit':
//       return { ...state,email:action.payload }
//     case 'mobile-edit':
//       return { ...state,mobile:action.payload }  
//     default: 
//       return state
//     }  
// }




// ***************** create model/interface for state ******************

// export interface Post{
//   id:number,
//   title:string,
//   description:string
// }

//  export interface AppState{
//   name:string,
//   email:string,
//   mobile:number,
//   id:number,
//   posts:Post[]
//  }

// export const userReducer = createReducer(
//   initialstate
// )

//  export const initialstate:AppState={
//   name:'',
//   email:'',
//   mobile: 5,
//   id:8,
//   posts:[{id:4,title:"prasanna",description:"this is model for state"}]
//  }


// export const initialState: AppState = {
//   name: '',
//   email: '',
//   mobile: 0,
//   id: 8,
//   posts: [
//     {
//       id: 4,
//       title: 'prasanna',
//       description: 'this is model for state'
//     }
//   ]
// };

// // ✅ THIS IS WHAT YOU WERE MISSING
// export const userReducer = createReducer(
//   initialState,

//   on(updateName, (state, { name }) => ({...state,name})),

//   on(updateEmail, (state, { email }) => ({...state,email})),

//   on(updateMobile, (state, { mobile }) => ({...state,mobile}))
// );

let initialState = {
  users:[]
};
export const userReducer = createReducer(
  initialState,on(updateUsers, (state, { users:[] }) => {
    return {...state,users:[]};
  })
)
 
