import { Component } from '@angular/core';
import { Testservice } from '../testservice';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink, RouterLinkActive } from '@angular/router';



@Component({
  selector: 'app-about',
  imports: [CommonModule,RouterLink,RouterLinkActive],
  templateUrl: './about.html',
  styleUrl: './about.css'
})
export class About {
  // mobiles : string[] = [];
  //  text:string='';
  //  constructor(private ts:Testservice){
  //   this.mobiles=this.ts.mobiles;
  //   this.text=this.ts.text;
  //  }
  // footies=[
  //   { id:1, name:'s'},
  //   { id:2, name:'p'},
  //   { id:3, name:'r'},
  // ];

//  swbranch=[
//   { id:'25A1034',name:'joy',branch:'ece'},
//   { id:'25A1065',name:'praisy',branch:'cse'},
//   { id:'25A1089',name:'rosi',branch:'cse'},
//   { id:'25A1084',name:'maira',branch:'ece'}
//  ];

//  storebranches=this.swbranch;
//  constructor(private route:ActivatedRoute){
//   this.route.queryParamMap.subscribe(params=>{
//     const match=params.get('branch');
//     if( match==='cse')
//     { 
//       this.storebranches=this.swbranch.filter(u => u.branch==='cse');
//     }
//     else if(match==='ece')
//     {
//       this.storebranches=this.swbranch.filter(u => u.branch==='ece');
//     }
//     else
//     {
//       this.storebranches=this.swbranch;
//     }


//   });
//  }





}
