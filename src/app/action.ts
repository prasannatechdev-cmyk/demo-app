 import { createAction, props } from "@ngrx/store"


// export const updateName =createAction('name-edit',props<{name:string}>())
// export const updateEmail =createAction('email-edit',props<{email:string}>())
// export const updateMobile =createAction('mobile-edit',props<{mobile:string}>())


//***********action creator************


// is a function ,that function generates an action
// action is one object
// object means, the input which we pass while dispatching 
// And this object is called action
// so based on this action we will write the logic in the reducer function
// thing which generates this " {type:'name-edit',payload:input.value} " we will call as action creator

// export function updateName(name:any){
//     return {
//         type:'name-edit',
//         payload:name
//     }
// }
// export function updateEmail(email:any){
//     return {
//         type:'email-edit',
//         payload:email
//     }
// }
// export function updateMobile(mobile:any){
//     return {
//         type:'mobile-edit',
//         payload:mobile
//     }
// }








// below is using createReducer and createAction methods 

// export const updateName =createAction('name-edit',props<{name:string}>())
// export const updateEmail =createAction('email-edit',props<{email:string}>())
// export const updateMobile =createAction('mobile-edit',props<{mobile:number}>())








// createAction --> it takes 2 arguments.
// 1 is  type ex: 'name-edit' (to which type an action should be performed) 
// 2 is value (to edit that it requires some value,there is one function named "props()", we need to call it.
// need not to give any input, just it has one thing that is "generix" and '< >' are generix symbols. but should pass it as an object.
// Here we have to define the type which is passed)




export const updateName = createAction(
  'Update Name',
  props<{ name: string }>()
);

export const updateEmail = createAction(
  'Update Email',
  props<{ email: string }>()
);

export const updateMobile = createAction(
  'Update Mobile',
  props<{ mobile: number }>()
);

export const getUsers = createAction('get-users');
export const updateUsers = createAction(
    'update-users',props<{users:any[]}>()
)