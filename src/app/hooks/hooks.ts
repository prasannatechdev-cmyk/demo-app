import { AfterContentChecked, AfterContentInit, AfterViewChecked, AfterViewInit, Component, DoCheck, Input, OnChanges, OnDestroy, OnInit, SimpleChanges, ɵɵNgOnChangesFeature } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
// import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-hooks',
  standalone:true,
  imports: [CommonModule,FormsModule],
  templateUrl: './hooks.html',
  styleUrl: './hooks.css'
})
export class Hooks {

// ------ngOnChanges----------

  // @Input() cdata:any;

  // constructor(){}

  // ngOnChanges(changes:SimpleChanges):void{
  //   console.log("onchanges called");
  //   console.log(changes['cdata']);
  // }




// -------------ngOnchanges----------------

  // @Input() odata="ondata";

  // ngOnInit(): void {
  //   console.log("OnInit Called");
  //   //  console.log(this.odata);
  //   console.log("In OnInit",this.odata);   
  // }

  //  constructor(){
  //   console.log("constructor Called");
  //   console.log("In constructor",this.odata);
  //  }



  //---------------ngDocheck---------------

//   mobiles=[
//   "OPPO A74",
//   "Redmi",
//   "Samsung",
//   "IQOO",
//   "IQOO"
// ];

// mobile:any;
//   constructor(){}
  
//   ngDoCheck():void{
//     console.log("child docheck called");
//   }

//   ngOnChanges(changes:SimpleChanges):void{
//     console.log("onchanges called")
//   }




 //---------------ngAfterViewInit() and ngAfterViewChecked()---------------



//---------------ngAfterContentInit() and ngAfterContentChecked() (used in child component when content projects from parent to child)---------------

// ngAfterContentInit(): void {
//   console.log("ngAfterContentInit called");
// }

// ngAfterContentChecked(): void {
//   console.log("ngAfterContentChecked called");
// }

// --------------ngOnDestroy-----------
// txt:string="ngOnDestroy(alert) displays before moving to other router link";
// ngOnDestroy(): void {
//   console.log("ngOnDestroy called");
  // window.alert(this.txt);
  // window.print();
  // window.confirm(this.txt);
// }





}
