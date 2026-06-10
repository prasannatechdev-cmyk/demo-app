import { Component, OnInit } from '@angular/core';
import { Subjectservice } from '../subjectservice';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-subject-todolist',
  standalone:true,
  imports: [CommonModule,FormsModule],
  templateUrl: './subject-todolist.html',
  styleUrl: './subject-todolist.css'
})
export class SubjectTodolist {


// constructor(private ts:Subjectservice){}

// todos:any=[];

// ngOnInit(): void {
//   console.log("sample subject c1");
//   this.ts.todoList.subscribe(
//     // (data:any)=>{console.log(data)
//       (data:any)=>{this.todos=data}

//     // }
//   )
//   this.ts.sendTodos();
// }





}
