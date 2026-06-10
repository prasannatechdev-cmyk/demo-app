import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormArray, FormArrayName, FormBuilder, FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators} from '@angular/forms';

export interface User {
  id: number;
  name: string;
  username:string;
  email: string;
  // address: string
}

@Component({
  selector: 'app-forms',
  standalone:true,
  imports: [ReactiveFormsModule,FormsModule,CommonModule],
  templateUrl: './forms.html',
  styleUrl: './forms.css'
})
export class Forms {

  /******TEMPLATE DRIVEN FORMS******/
// show(name:any,pass:any)
// {
//   console.log(name);
//   console.log(pass);
// }
// display(usn:any,psw:any,grp:any)
// {
//   console.log(usn);
//   console.log(psw);
//   console.log(grp);
// }
// focus(user:any,pwd:any,smpl:any)
// {
//   console.log(user);
//   console.log(pwd);
//   console.log(smpl);
// }
// visible(form:any)
// {
//     console.log(form);
//     // console.log(pd);
// }

// submit(nform:any)
// {
//   // nform.value.fname="prasanna"; //data set but not display in field
//   // console.log(nform.value.fname); //data was set but not displaying in field
  
//     nform.setValue({      //is used to set all properties    
//       'fname':"prasanna",
//       'fpass':"1234",
//     });
//     console.log(nform.value.fname);
//     console.log(nform.value.fpass);


//     nform.control.patchValue({   //is used to set particular properties
//       'fname':"shagantiprasanna"   
//     })
//     console.log(nform.value.fname);
// }


// dis(tem:any)
// {
//     tem.control.setValue({
//       'f':"shaganti",
//       'l':"prasanna"
//     })
//     console.log(tem.value);

//     tem.control.patchValue({
//       'f':"prasanna"
//     })
//     console.log(tem.value);
// }

// showform(a:any,b:any)
// {

//   // console.log(a.value);
//   // console.log(b.value);

//   a.control.setValue("shaganti");
//   console.log(a.value);
//   b.control.setValue("prasanna@gmail.com");
//   console.log(b.value);
//   a.control.patchValue("checking")
//   console.log(a.value);

//   // a.control.patchValue("checking");
//   // console.log(a.value);
// }




// reflect(nsform:any){
//   console.log(nsform.value);
//   nsform.setValue({
//     'personal':
//     {
//       'f':"first",
//       'l':"last"
//     }
//   });
//   console.log(nsform.value);
// }


/***REACTIVE FORMS***/


// login=new FormGroup({
//   uname:new FormControl(),
//   pass:new FormControl()
// });

// show(){
//   console.log(this.login);
//   console.log(this.login.value);  //to get the values of all the formControls inside formgroup
//   console.log(this.login.controls['uname'].value.status); //to get uname control only(particular formControl) which is inside formgroup
// }

//------------------VALIDATIONS & ERRORS------------------
// reg=new FormGroup({
//   name:new FormControl("jhon",Validators.required),
//   email:new FormControl("s@gmail.com",[Validators.required,Validators.minLength(4)]) 
// })
// submit(){
//   console.log(this.reg);
// }


//----------FORM ARRAY-------------
// testform=new FormGroup(
//   {
//     mobilenums:new FormArray(
//       [
//         new FormControl("+91",Validators.required),
//         // new FormControl(), 
//       ]
//     )
//   }
// )
// add(){
// // console.log(this.testform);
// //* testform.get('mobilenums') *  this is not a normal array it is related to angular's "abstract control type" or someting type 
//   let addmobile=this.testform.get('mobilenums') as FormArray;    //to use it in normal way
//   addmobile.push(new FormControl("+91",Validators.required),)   
//   console.log(addmobile);
// }
// delete(i:number)
// {
//   let delmobilenums=this.testform.get('mobilenums') as FormArray;
//    delmobilenums.removeAt(i);
//   console.log(delmobilenums);
// }


// //-------------FORM BUILDER------------------
//  regform!: FormGroup;
// constructor(private fb:FormBuilder){}
// ngOnInit() {
//   this.regform= this.fb.group(
//     {
//       name:this.fb.control("enter name",Validators.required),
//       email:["email@gmail.com",Validators.required],
//       mobile:["+91",[Validators.required,Validators.minLength(10)]],
//       test:this.fb.control(null),  //should give atleast one value or otherwise null inside formcontrol inside
//           arr:this.fb.array([
//           // this.fb.control(''),
//           // this.fb.control(''),
//         ["array1"],
//         ["array2"],  
//           ]),
      
//     });
// }
// get arr(): FormArray {
//         return this.regform.get('arr') as FormArray;
//       }

// //The above line creates a getter function (a “shortcut”) that:
// //* Finds the FormArray named 'arr' inside your form (regform).
// // * Tells TypeScript
// // “Hey, this thing is a FormArray, not just some random control.”
// //* Lets you use it directly in your HTML as arr.

// click(){
//   console.log(this.regform);
// }

// ------------------CUSTOM VALIDATIONS------------------

// grp=new FormGroup({
// name:new FormControl("null",[Validators.required,this.UpperCaseTest]),
// password:new FormControl("psw",[Validators.required,this.Password])
// })

 
//  UpperCaseTest(c:any){
//   let pattern=/[A-Z]/
// if(pattern.test(c.value)){
//   return null
// }
//   return {'noupper':true}
//  }

// Password(p:any){
//   let pattern=/[A-Z]{3}[a-z]{3}[0-9]{4}/
//   if(pattern.test(p.value)){
//     return null;
//   }
//   return {'noupper':true}
// }

// click(){
//   console.log(this.grp)
// }

// ------------------ASYNC VALIDATIONS------------------

// agrp=new FormGroup({
//   username:new FormControl(null,Validators.required,this.usercheck)
// })

// usercheck(control:any):Promise<any>{    //usercheck is a validator,we use this in formcontrol instance and to which field we bind this in form then we get all its instances into this function and we can pointout with any name
//   let response=new Promise(
//     (resolve,reject)=>{     //these are call back functions, can use any aguments,in promise object we return this arguments based on conditions   
//       let users=['user1','user2','user3'];
//       let name=control.value;   //storing value in temporary variable(name),
//       //  to get the value of the control field then we use ".value" to that name of the input field which we bind to the form field so we retrieve its value as "control.value", 
//       // so to check with the already existing username then we use an array
//       setTimeout(()=>{    //used to allow to check the data(that is users) after some duration
//         if(users.indexOf(name)>=0){  //if index of that value is >=0 then returns that this data already exists which means if user entered data already exists in an array then returns error
//           resolve({'duplicateuser':true})   //we return the error using the resolve method, we can access this in "then" method of promise object, but here we need not to write "then" method manually, just whatever we pass in resolve method
//         }
//         else{                //if user enter data does not exist in array then returns null    
//           resolve(null)
//         }
//       },1000)    //displays the data after this time
//     }
//   )
//  return response
// }

// click(){
//   console.log(this.agrp);
// }


// --async pipe--
// constructor(private http:HttpClient){}
// users:any;
// data:any;
// ngOnInit(){
//   this.http.get("https://jsonplaceholder.typicode.com/users").subscribe(
//     (data)=>{
//       this.users=data;
//     }
//   )
// }

// if we use json then we don't require to use subscription

// ngOnInit(){
 
//   this.users=this.http.get("https://jsonplaceholder.typicode.com/users")

// }




// n:number;
// s:string
// a:any;
// na:number[];
// sa:string[];
// aa:any[];
// ca: Array<any>;

// constructor(){
// console.log(this.n=1);
// console.log(this.s="spr");
// console.log(this.a="12spr34");
// console.log(this.na=[1,2,3,4]);
// console.log(this.sa=["s","p","r","r"]);
// console.log(this.aa=["s",2,"p",4]);
// console.log(this.ca=[1,"hii",2,3,"welcome"]);
// }


// Sign Up Form

// signup=new FormGroup(
//   {
//     fn:new FormControl(),
//     em:new FormControl(),
//     ps:new FormControl()
//   })


// handleSubmit(s:any){
// console.log(s.value);
// s.reset();
// }


  form=new FormGroup({
    fname:new FormControl(null,Validators.required),
    eml:new FormControl(null,Validators.required),
    psw:new FormControl(null,[Validators.required,Validators.minLength(4)]),
    cpsw:new FormControl(null,Validators.required)
  })





submit(f:any)
{
  console.log(f);
  // this.form.reset();
   console.log("fname control:", this.getc('fname'));
  console.log("fname errors:", this.gete('fname'));
}

getc(control:any){
  return this.form.get(control);
 
}
gete(control:any){
  return this.form.get(control)?.['errors'];
}


}
