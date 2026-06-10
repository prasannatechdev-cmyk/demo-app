import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Subjectservice } from '../subjectservice';

@Component({
  selector: 'app-behaviorsubject-home',
  imports: [RouterLink],
  templateUrl: './behaviorsubject-home.html',
  styleUrl: './behaviorsubject-home.css'
})
export class BehaviorsubjectHome {

ss:any;




// constructor(private ts:Subjectservice){}

// ngOnInit(): void {

  //-----subscribing to behavior subject
  // this.ts.b1.subscribe(
  //   (data)=>{console.log(data)}
  // )


  //-----subscribing to SimpleSubject and BehaviorSubject

//    this.ss=this.ts.s1.subscribe(
//     (data)=>{console.log(data)}
//   )
//    this.ts.b1.subscribe(
//     (data)=>{console.log(data)}
//   )
// }

// emit(){
//   this.ss.next("second data");
// }



}
