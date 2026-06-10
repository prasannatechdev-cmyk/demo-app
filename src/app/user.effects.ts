import { Injectable } from "@angular/core"
import { UserService } from "./user-service"
import { Actions, createEffect, ofType } from "@ngrx/effects"
import { map, mergeMap, pipe } from "rxjs"
import { getUsers, updateUsers } from "./action";



@Injectable()

export class UserEffects {

// constructor(private actions:Actions, private userService:UserService){}

    // getusers= createEffect(
        // ()=>{}
    // )


//   // ✅ MUST be Actions (from @ngrx/effects)
//   constructor(
//     private actions$: Actions,
//     private userService: UserService
//   ) {}



// fetchUsers = createEffect(() =>   //can give 2 inputs. but first input is compulsory and is optional
//  this.actions$.pipe(
//     ofType(getUsers),
//     mergeMap(() =>
//     this.userService.getData().pipe(
//         map(users=>updateUsers({users})),   // "updateUsers() -- is an action" whenever an action is called then it automatically dispatch
//     )
//    )
//  ),
//  {
//     dispatch:false //by default it is true
//  }
// );














}



// 1.install
// 2. create new file
// 3. create new class in that file
// 4. export class name in "app.config.ts" and include class name in provider
// 5. should use "@injectable" decorator to use other dependencies in this class
//    dependencies means we can inject any services in constructor
//    constructor (private actions$:Actions,private userService:UserService)
//    to use effects must include actions in constructor
//    actions which we create emits data in observable format
//6. how many different API calls we want to make then that many "createEffect" we have to do
//   "createEffect()" will be in ngrx effects and we need to give another callback function inside this function
//  whenever gets "action" then should do an "api call" then with the "response" from this api call should "dispatch another action" 
// effects, it should map the actions every time as we dispatch.
//  and whenever we get action, should do an api call and whatever the response gets from an api call, with that should dispatch another action 
// to do this, firstly,should use an observable which we inject.here Actions in an observable and also a service.
// observable means it emits some data,but here instead of emit it directly we use an operator named "pipe". through this operator, the data which gets from 
// observable will be converting into another form and used to do another tasks.
// the data which an action observable emits is an action only.
// API call will be sent only which we match and the action which we dispatch (ofType(getUsers) and what we get when we dispatch),
// if this not happen then further process will not be done 
// Here we have to write an api call only when actions are matched, so for this reason we use "ofType()".
// we can write multiple actions in this ofType() function.
// but generally we map "one api call" to "one action" only