import { Component } from '@angular/core';
import { Subjectservice } from '../subjectservice';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-subject-todoform',
  standalone:true,
  imports: [CommonModule,FormsModule],
  templateUrl: './subject-todoform.html',
  styleUrl: './subject-todoform.css'
})
export class SubjectTodoform {

// constructor(private ts:Subjectservice){}


// addTodo(t:string){
//   this.ts.addNewTodo(t);
  
// }


}
