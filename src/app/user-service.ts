import { HttpClient, provideHttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserService {



// private url = 'http://localhost:4200/mobiles';

//   constructor(private http: HttpClient) {}

//     getmobiles(){
//     return this.http.get<any[]>(this.url);}
    
//   delete(id:any){
//     return this.http.delete<any[]>(this.url+"/"+id);
//   }

  

// // constructor(private http:HttpClient){}
// //  url="http://localhost:4200/mobiles";

// //     getmobiles():Observable<any[]>{
// //       return this.http.get<any>(this.url);
// //     }


//   // users=[
//   //   {
//   //     "id":1,
//   //     "name":'daisy',
//   //     "email":'daisy@gmail.com'
//   //   },
//   //   {
//   //     "id":2,
//   //     "name":'rosy',
//   //     "email":'rosy@gmail.com'
//   //   },
//   //   {
//   //     "id":3,
//   //     "name":'jhon',
//   //     "email":'jhon@gmail.com'
//   //   },
//   // ]
// taskid=3;
// todolist=[
//   { id:1, 'task':"task1"},
//   { id:2, 'task':"task2"}
// ]

// addtodo(taskname:any)
// {
//   this.todolist.push({"id":this.taskid++,'task':taskname});
// }

// deletetodo(index:any){
//   this.todolist.splice(index,1);
// }


// taski=4;
// list=[
//   {id:1 ,'task':"task1"},
//   {id:2, 'task':"task2"},
//   {id:3, 'task':"task3"},
//  ];

// addinput(taskname:any)
// {
//   this.list.push({"id":this.taski++,'task':taskname})
// }
// deleteinput(index:any){
//   this.list.splice(index,1);
// }


 
// using this service for "EFFECTS" concept in NGRX library
constructor(private http:HttpClient){}
getData(){
  return this.http.get<any[]>('https://jsonplaceholder.typicode.com/users');
}











 

}


