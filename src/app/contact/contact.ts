import { Component } from '@angular/core';
import { Testservice } from '../testservice';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { UserService } from '../user-service';

@Component({
  selector: 'app-contact',
  imports: [FormsModule,RouterOutlet,CommonModule,RouterLink,RouterLinkActive],
  templateUrl: './contact.html',
  styleUrl: './contact.css'
})
export class Contact {
  // mobiles: string[]=[];
  // constructor(private ms:Testservice){
    // this.flowers=this.fl.flowers;
  //   this.mobiles=this.ms.mobiles;
  // }
  // persons = [
  //   { id: 1, name: 'John',category:'hod'},
  //   { id: 2, name: 'Jane',category:'principal'},
  //   { id: 3, name: 'Alice',category:'hod'},
  //    { id: 4, name: 'Jia',category:'hod'},
  //   { id: 5, name: 'raisy',category:'principal'},
  //   { id: 6, name: 'lia',category:'hod'}
  // ];
  // filteredPersons=this.persons;
  // constructor(private route:ActivatedRoute){
  //    this.route.queryParamMap.subscribe(params => {
  //     const type = params.get('category');  // all | faculty | student

  //     if (type === 'hod') {
  //       this.filteredPersons = this.persons.filter(p => p.category === 'hod');
  //     } else if (type === 'principal') {
  //       this.filteredPersons = this.persons.filter(p => p.category === 'principal');
  //     } else {
  //       this.filteredPersons = this.persons; // default = all
  //     }
  //   });
  // }

// taskinput="hii";
    
// ngOnInit(): void{
// }

// constructor(private ts:UserService){}
// addtask(){
// this.ts.addtodo(this.taskinput);
// this.taskinput="";
// }

// resetform(){
//   this.taskinput="";
// }



}
