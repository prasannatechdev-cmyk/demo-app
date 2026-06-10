import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Crudservice } from '../crudservice';
// import { UserService } from '../user-service';


@Component({
  selector: 'app-crud',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './crud.html',
  styleUrl: './crud.css'
})

export class Crud {

  showform: any = false;
  name = ""
  price = ""
  ram = ""
  storage = ""
  heading = ''

  //read//
  mobiles: any[] = [];
  constructor(private ms: Crudservice) {

    this.mobiles = this.ms.mobiles;
  }

  //delete
  deletemobiles(id: any) {
    this.ms.mobiles.splice(id, 1);
  }

  //add
  addmobiles() {
    this.showform = true;
    this.heading = 'Add Mobile Details';

    // resetForm
    this.name = '';
    this.price = '';
    this.ram = '';
    this.storage = '';
    // this.resetForm()
  }


  editindex: number | null = null;


  //update
  // OPEN EDIT FORM
  editmobile(mobile: any, index: number) {
    this.showform = true;
    this.heading = 'Edit Mobile Details';
    this.editindex = index;

    // prefill form with row data
    this.name = mobile.name;
    this.price = mobile.price;
    this.ram = mobile.ram;
    this.storage = mobile.storage;
  }

  // SAVE (Add or Update)
  saveMobile() {
    let mobile = {
      name: this.name,
      price: this.price,
      ram: this.ram,
      storage: this.storage
    };

    if (this.editindex !== null) {
      this.ms.updateMobile(this.editindex, mobile); // UPDATE(edit)
    } else {
      this.ms.addmobile(mobile); // ADD
    }
    this.showform = false;
    // this.resetForm();
  }

  closeForm() {
    this.showform = false;
  }

  // resetForm(){
  //   this.name = '';
  //   this.price = '';
  //   this.ram = '';
  //   this.storage = '';
  // }


  // -------------without service(below code)--------------//


  //......../app.ts/.........//
  //   details:any
  //   name:any=""
  //   price:any=""
  //   ram:any=""
  //   storage:any=""
  //   formHeader:any;
  //   showform:any=false;
  //   nid=4; //new id


  //    //READ (reading values using this in html)
  //   mobiles=[
  //     {
  //       id:1,
  //       name:"vivo",
  //       price:20000,
  //       ram:4,
  //       storage:128
  //     },
  //     {
  //       id:2,
  //       name:"oppo",
  //       price:17000,
  //       ram:6,
  //       storage:32
  //     },
  //     {
  //       id:3,
  //       name:"realme",
  //       price:70000,
  //       ram:8,
  //       storage:128
  //     }
  //   ];

  //   //DELETE//
  //   deletemobile(id:any){
  //   this.mobiles.splice(id,1);
  //   }


  //   //CREATE//
  //   //(add)
  // addmobiles(){
  //   this.formHeader = "ADD MOBILE";
  //   this.showform = true;
  //   this.editIndex = null;   // ensure we're not in edit mode

  //   // 🔹 reset form fields
  //   this.name = "";
  //   this.price = "";
  //   this.ram = "";
  //   this.storage = "";
  //   }
  //   closeform(){
  //     this.showform=false;      //closing form inside add mobiles
  //   }


  //   //add and update(edit) mobile
  //     submitform(){
  //     let details = {
  //     name: this.name,
  //     price: this.price,
  //     ram: this.ram,
  //     storage: this.storage
  //   };
  //    //**********UPDATE**********//
  //   if (this.editIndex !== null) {            //(edit existing mobiles)//
  //     // 🔹 Update existing row
  //     this.mobiles[this.editIndex] = {
  //       id: this.mobiles[this.editIndex].id, // keep old id
  //       name: details.name,
  //       price: details.price,
  //       ram: details.ram,
  //       storage: details.storage
  //     };
  //     this.editIndex = null; // reset after update
  //   } else {         //**********CREATE**********//  //(adding new mobiles)// 
  //     // 🔹 Add new row
  //     let newMobile = {
  //       id: this.nid++,
  //       name: details.name,
  //       price: details.price,
  //       ram: details.ram,
  //       storage: details.storage
  //     };
  //     this.mobiles.push(newMobile);
  //   }
  //   this.closeform(); // hide form after submit
  // }


  // //UPDATE(view the edit form)//
  //   editIndex: number | null = null;
  //   editmobile(mobile: any, index: number) {
  //   this.showform = true;
  //   this.formHeader = "EDIT MOBILE";
  //   this.editIndex = index;

  //   // fill form fields with row data
  //   this.name = mobile.name;
  //   this.price = mobile.price;
  //   this.ram = mobile.ram;
  //   this.storage = mobile.storage;
  // }




  // // C → Create: addmobiles() + part of submitform() (when editIndex === null)

  // // R → Read: mobiles[] + *ngFor in HTML

  // // U → Update: editmobile() + part of submitform() (when editIndex !== null)

  // // D → Delete: deletemobile()


  // // **SEPARATE METHOD FOR ADD MOBILES**//
  // //  subform(details:any){
  // //     let items:{id:number,name:string,price:number,ram:number,storage:number}={id:this.nid++,name:details.name,price:details.price,ram:details.ram,storage:details.storage}
  // //     this.mobiles.push(items)
  // //   }
  // //   submitform(){
  // //     let details={
  // //       name:this.name,
  // //       price:this.price,
  // //       ram:this.ram,
  // //       storage:this.storage
  // //     }
  // //     this.subform(details);    //submitting form inside add mobiles
  // //     this.closeform();         //and closing it immediately
  // //   }


}

