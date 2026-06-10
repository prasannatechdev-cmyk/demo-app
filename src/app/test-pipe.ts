import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'test'
})
export class TestPipe implements PipeTransform {

  transform(p:any,name:string): any {
   console.log(p.myname);
   console.log(p.age);
   console.log(p.salary);
   if(p.age>20)
   {
      return `${name} ${p.myname} is senior developer `;
   }
   else
   {
    return `${name} ${p.myname} is junior developer`;
   }
 }

}
