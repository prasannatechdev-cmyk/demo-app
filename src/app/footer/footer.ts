import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { ActivatedRoute, Routes } from '@angular/router';
import { UserService } from '../user-service';

// interface Product{
//   id:"number";
//   title:"string";
//   price:"number"  
// }

// interface module{
//   id:number;
//   title:string;
//   price:number;
// }

@Component({
  selector: 'app-footer',
  imports: [CommonModule],
  templateUrl: './footer.html',
  styleUrl: './footer.css'
})
export class Footer {

  // resvar:module[]=[];
  // constructor(private hcr:HttpClient){}
  // response()
  // {
  //   this.hcr.get<any>('https://fakestoreapi.com/products')
  //     .subscribe((res)=>{
  //      res=this.resvar; 
        // console.log(res);
  //     });
  // }

// countries=[
//   { id:45,name:'sia',country:'india'},
//   { id:37,name:'lasa',country:'Uk'},
//   { id:91,name:'gin',country:'US'},
//   {id:21,name:'Mec',country:'india'}
// ];
// nation=this.countries;
// constructor(private route:ActivatedRoute){
// this.route.queryParamMap.subscribe(params=>{

//   const type=params.get('country');
//   if(type==='india')
//   { this.nation=this.countries.filter( n=>n.country==='india');}
//   else if(type==='UK')
//   { this.nation=this.countries.filter( n=>n.country==='UK');}
//   else if(type==='US')
//   { this.nation=this.countries.filter( n=>n.country==='US');}
//   else 
//   { this.nation=this.countries;}
// });


// }


// constructor(private req:HttpClient){}
// data:Product[]=[];

// getResponse()
// {
//   this.req.get<Product[]>("https://fakestoreapi.com/products")
//   .subscribe((data)=>{
//     this.data=data
//     console.log(data)});
// }



// constructor(private ts:UserService){}
// todos:any;
// ngOnInit(): void {
// this.todos=this.ts.todolist;
// }

// removetodo(index:any){
//   this.ts.deletetodo(index);
// }



}
