import { CommonModule } from "@angular/common";
import { Component } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UserService } from "../user-service";
import { Usercard } from "../usercard/usercard";
import { Home } from "../home/home";
import { Header } from "../header/header";
import { Body } from "../body/body";
import { Contact } from "../contact/contact";
import { Footer } from "../footer/footer";
import { RouterOutlet } from "@angular/router";




@Component({
  selector: 'app-previouswork',
  standalone:true,
  imports: [Usercard,Home,Contact,Body,Footer,Header,CommonModule,FormsModule,RouterOutlet],
  templateUrl: './previouswork.html',
  styleUrl: './previouswork.css'
})
export class Previouswork {



//  mobiles:any=[
//   {
//     name:"abc",
//     price:20000,
//     ram:6,
//     storage:64,
//   },
//   {
//     name:"def",
//     price:17000,
//     ram:4,
//     storage:128,
//   }
//  ];




  // constructor(private ms:UserService){}
  // mobiles:any[]= []; 
  // ngOnInit(): void{
  //   this.ms.getmobiles().subscribe(
  //     { 
  //       next: (data:any) => { this.mobiles=data;
  //           console.log(this.mobiles)},
        
  //       error: (err:any) => { console.log('Error fetching mobiles:', err);}
  //     })
  // }

  
  //     deletemobile(id:any){
  //       this.ms.getmobiles();
   
  //     }


}
