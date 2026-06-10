import { CommonModule } from '@angular/common';
import { Component,EventEmitter,Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink, RouterLinkActive, RouterOutlet, Routes } from '@angular/router';
import { UserService } from '../user-service';


@Component({
  selector: 'app-header',
  standalone:true,
  imports: [RouterOutlet,RouterLinkActive,RouterLink,CommonModule,FormsModule],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class Header {

  // constructor(private r:Router){}
// navigate()
//  { 
//   this.r.navigate(['']);
  // this.r.navigate(['/users'], { queryParams: { type: 'faculty'} });
// }

//  testfun()
//  {
//   this.r.navigate(['/login']);
//  }


// @Input() ptoc:string='';
// @Input() pa:any=[]; 
// @Input() ct:string='';
// @Input() pc:string='';
// @Input() d11:string='';
// @Input() d22:any=[];
// @Input() pr11:string='';
// @Input() pr22:any=[];



// header:string="using button";
// @Output() hdr=new EventEmitter();
// headfun()
// {
//   this.hdr.emit(this.header);
// }

// sample:string="child to parent";
// @Output() comp=new EventEmitter();
// compfun()
// {
//   this.comp.emit(this.sample);
// }

// updatemessage(e:any)
// {
//   this.sample=e.target.value;
// }

// samplee:string="ctop using template reference variable";

// change(e:any)
// {
//   this.samplee=e.target.value;
// }


// simple:string="views in parent component";
// passtoparent()
// {
//   return this.simple;
// }


// example:string="this is accessed by parent";
// accessing()
// {
//   return this.example;
// }

constructor(private tf:UserService){}

//  list=[
//   {
//     id:1 ,'task':"task1"
//   },
//   {
//     id:2, 'task':"task2"
//   },
//   {
//     id:3, 'task':"task3"
//   }
//  ];



// tdlist:any;
//  ngOnInit():void{
//   this.tdlist=this.tf.list;
//  }
//  remove(index:any)
//  {
//   this.tf.deleteinput(index);
//  }



}
 