import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class Crudservice {

nid:any=4;

  mobiles:any=[
  {
    id:1,
    name:"redmo",
    price:20000,
    ram:6,
    storage:64,
  }
  ,
  {
    id:2,
    name:"vivo",
    price:17000,
    ram:4,
    storage:128,
  },
   {
    id:3,
    name:"oppo",
    price:70000,
    ram:4,
    storage:128,
  }
 ];


delete(id:any){
this.mobiles.pop(id);
}

addmobile(mobile:any){
 let mobileItem:{ id:number,name:string,price:number,ram:number,storage:number}={id:this.nid++,name:mobile.name,price:mobile.price,ram:mobile.ram,storage:mobile.storage}
 this.mobiles.push(mobileItem)
}



// UPDATE
  updateMobile(index:number, mobile:any){
    this.mobiles[index] = {
      id: this.mobiles[index].id,  // keep old id
      name: mobile.name,
      price: mobile.price,
      ram: mobile.ram,
      storage: mobile.storage
    };
  }






  
}
