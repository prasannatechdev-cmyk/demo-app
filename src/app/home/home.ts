import { Component, Input } from '@angular/core';
import { Testservice } from '../testservice';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
// import { RouterLink, RouterOutlet } from '@angular/router';
import { Usercard } from '../usercard/usercard';
import { Header } from '../header/header';
import { UserService } from '../user-service';
// ɵɵNgOnChangesFeature

@Component({
  selector: 'app-home',
  imports: [FormsModule,Header,Usercard,CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
  // providers:[Testservice]
})
export class Home{
  // mobiles: string[] = []; 
  
  // constructor(private ts:Testservice){
  //   this.mobiles=this.ts.mobiles;
  //  }
  //   mobfun()
  // {
  //   this.ts.mobiles.push('nokia');
  // }

  // updateList() {
  //   this.mobiles.push('New Mobile - Home'); // only changes local copy
  // }
  

  // inputdata:any="hii";

  // constructor(private tf:UserService){}
  // add(){
  //   this.tf.addinput(this.inputdata);
  //   this.inputdata="";
  // } 
  // reset(){
  //   this.inputdata="";
  // }



  





}
