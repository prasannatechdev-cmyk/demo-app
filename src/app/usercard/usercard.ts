import { Component } from '@angular/core';
import { ActivatedRoute, RouterLink, RouterLinkActive } from '@angular/router';
import { UserService } from '../user-service';
import { Subscription } from 'rxjs';
import { CommonModule } from '@angular/common';
  

@Component({
  selector: 'app-usercard',
  imports: [CommonModule],
  templateUrl: './usercard.html',
  styleUrl: './usercard.css'
})
export class Usercard {

///***below code related to SNAPSHOT***///
//  id: string | null = null;
//   name: string | null = null;

//   constructor(private route: ActivatedRoute) {
//     // using snapshot
//     this.id = this.route.snapshot.paramMap.get('id');
//     this.name = this.route.snapshot.paramMap.get('username');   // here id and username defined from "app.route.ts"
//   }

// id: string | null = null;
//   name: string | null = null;
//   private sub: Subscription;

  // constructor(private route: ActivatedRoute) {
    // subscribe to route param changes
  //   this.sub = this.route.paramMap.subscribe(params => {
  //     this.id = params.get('id');
  //     this.name = params.get('username');
  //   });
  // }

  // ngOnDestroy() {
    // cleanup subscription when component is destroyed
  //   this.sub.unsubscribe();
  // }

  // institutes :any[]=[
  //   { code:1,name:'school1',type:'school'},
  //   { code:2,name:'college1',type:'college'},
  //   { code:3,name:'college2',type:'college'},
  //   { code:4,name:'school2',type:'school'}
  // ];

  //  listing=this.institutes;
  //  constructor(private route:ActivatedRoute){
  //   this.route.queryParamMap.subscribe(params=>{
  //     const type=params.get('instype')     
  //     if(type === 'college')
  //     { this.listing=this.institutes.filter(u=> u.type === 'college');}
  //     else if(type === 'school')
  //     { this.listing=this.institutes.filter(u=> u.type === 'school');}
  //     else
  //     { this.listing=this.institutes;}

  //  });
  //  }


      text="this is hello";
      data="this is content";








}
