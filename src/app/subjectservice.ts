import { Injectable } from '@angular/core';
import { AsyncSubject, BehaviorSubject, ReplaySubject, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Subjectservice {
 
// ----------- 1..simple subject---------- 
//   todos=[
//     'task1',
//     'task2',
//     'task3',
//   ];

// todoList=new Subject(); //creating object to subject
// sendTodos(){
//   this.todoList.next(this.todos); //sending data using next()  
// }
// constructor(){
//   this.sendTodos();
// }

// addNewTodo(t:any){
//   this.todos.push(t);
//   this.sendTodos();
// }

//------ 2..Behavior Subject---------

// s1=new Subject();
// b1=new BehaviorSubject("behaviour subject");

// constructor(){
//   this.s1.next("simple subject");
//   this.b1.next("2nd behavior subject")

// }

// ------------------Replay Subject-------------- --
// bs=new BehaviorSubject("behavior subject");
// rs=new ReplaySubject(5,2000);

// constructor(){
  
//   this.bs.next("Behavior1");
//   this.bs.next("Behavior2");
//   this.bs.next("Behavior3");
//   this.rs.next("Replay1");
//   this.rs.next("Replay2");
//   this.rs.next("Replay3");
//    this.rs.next("Replay4");
//   this.rs.next("Replay5");
//   this.rs.next("Replay6");
// }



// ------------------Async Subject-------------- --
// as=new AsyncSubject();

// constructor(){
//   this.as.next("data1");
//   this.as.next("data2");
//   // this.as.complete();
// }












}
