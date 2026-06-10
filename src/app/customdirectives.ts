import { Directive, ElementRef, Input, TemplateRef, ViewContainerRef } from '@angular/core';

@Directive({
 
  selector: '[appCustomdirectives]',
  
})
export class Customdirectives {

  // custom directives (for Attribute Directives)

  // constructor(private e?:ElementRef){
  //   if(e){
  //   e.nativeElement.style.border="2px solid red";
  //   e.nativeElement.style.background="pink";
  //   console.log(e);
  //   }
  // }
   


// we can do in 2 ways
// simple way is 
// we have 2 in class ,they are: setters and getters
// setter is used to set the properties of the class
// we should write the selector of the directive class to the class which is related to ngif directive and which we created for condition( @Input set appcustomdirective)
// so we get input into this function and that input is the condition which we pass in the ng-template container 
// and type of that condition is boolean as it was ngif 


// constructor(private html:TemplateRef<any>,private container:ViewContainerRef){}

// @Input() set appCustomdirectives(cond:boolean)  // "show" condition which is written in directive.html will come here
// {
//   if(cond){
//     this.container.createEmbeddedView(this.html)
//   }
//   else
//   {
//     this.container.clear();
//   }
// }



// constructor(h:ElementRef){
//   h.nativeElement.style.color="white";
//   h.nativeElement.style.fontSize="50px";
//   h.nativeElement.style.fontFamily="cursive";
//   h.nativeElement.style.backgroundColor="#990033";
//   h.nativeElement.innerHtml="this will add to original text";
// }

constructor(private html:TemplateRef<any>, private container:ViewContainerRef){}
@Input() set appCustomdirectives(condition:boolean){
  if(condition){
    this.container.createEmbeddedView(this.html);
  }
  else{
    this.container.clear();
  }
}


	// 








}
