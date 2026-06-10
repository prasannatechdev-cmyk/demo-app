import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ActivatedRoute, RouterOutlet } from '@angular/router';
import { UserService } from '../user-service';

@Component({
  selector: 'app-users',
  imports: [CommonModule],
  templateUrl: './users.html',
  styleUrl: './users.css'
})
export class Users {
  //  users = [
  //   { id: 1, name: 'John' },
  //   { id: 2, name: 'Jane' },
  //   { id: 3, name: 'Alice' }
  // ];
  // users :any[]=[];
  // constructor(private userservice:UserService){
  //   this.users=this.userservice.users;
  // }

  //  users = [
  //   { id: 1, name: 'Daisy',age:20},
  //   { id: 2, name: 'Rosy',age:25},
  //   { id: 3, name: 'Jhon',age:50}
  // ];

  // filteredUsers = this.users;

  // constructor(private route: ActivatedRoute) {}

  // ngOnInit() {
  //   // subscribe to query params
  //   this.route.queryParamMap.subscribe(params => {
  //     const active = params.get('active');
  //     if (active === 'true') {
  //       this.filteredUsers = this.users.filter(u => u.active);
  //     } else {
  //       this.filteredUsers = this.users;
  //     }
  //   });
  // }


   allUsers = [
    { id: 1, name: 'Alice', role: 'faculty' },
    { id: 2, name: 'Bob', role: 'student' },
    { id: 3, name: 'Charlie', role: 'faculty' },
    { id: 4, name: 'David', role: 'student' }
  ];

  filteredUsers = this.allUsers;

  constructor(private route: ActivatedRoute) {
    this.route.queryParamMap.subscribe(params => {
      const type = params.get('type');  // all | faculty | student
      if (type === 'faculty') {
        this.filteredUsers = this.allUsers.filter(u => u.role === 'faculty');
      } else if (type === 'student') {
        this.filteredUsers = this.allUsers.filter(u => u.role === 'student');
      } else {
        this.filteredUsers = this.allUsers; // default = all
      }
    });
  }
  
}
