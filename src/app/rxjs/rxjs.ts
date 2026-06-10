import { AfterViewInit, Component, OnInit, ViewChild, viewChild } from '@angular/core';
import {
  BehaviorSubject,
  debounceTime,
  distinctUntilChanged,
  filter,
  from,
  fromEvent,
  interval,
  map,
  merge,
  Observable,
  of,
  pipe,
  pluck,
  range,
  ReplaySubject,
  skip,
  Subject,
  take,
} from 'rxjs';
import { SubjectTodoform } from '../subject-todoform/subject-todoform';
import { SubjectTodolist } from '../subject-todolist/subject-todolist';
import { Subjectservice } from '../subjectservice';
import { CommonModule } from '@angular/common';
import { BehaviorsubjectHome } from '../behaviorsubject-home/behaviorsubject-home';
import { BehaviorsubjectProducts } from '../behaviorsubject-products/behaviorsubject-products';
import { RouterOutlet } from '@angular/router';
import { Title } from '@angular/platform-browser';

@Component({
  selector: 'app-rxjs',
  imports: [
    RouterOutlet,
    BehaviorsubjectHome,
    BehaviorsubjectProducts,
    CommonModule,
    SubjectTodoform,
    SubjectTodolist,
  ],
  templateUrl: './rxjs.html',
  styleUrl: './rxjs.css',
})
export class Rxjs implements OnInit, AfterViewInit {
  values: number[] = [];

  //  -------------OBSERVABLES-----------
  // ngOnInit(): void {
  // let myobs=new Observable((ob)=>{
  //   ob.next(1);
  //   ob.next(2);
  //   ob.error("error");
  // });

  // myobs.subscribe({
  //   next: (data)=>{console.log(data)},
  //   error: (err)=>{console.log(err)},
  //   complete:()=>{console.log("completed")}
  // }
  // );

  // }

  //-- using array  and set setTimeout() ----
  // arr:any=[];

  // ngOnInit(): void {
  //   let obs=new Observable((args)=>{
  //     args.next(2000);
  //     args.next(3000);
  //     // args.error("has error");
  //     args.complete();
  //   });
  //   setTimeout( ()=>
  // obs.subscribe({
  //   next:(data)=>this.arr.push(data),
  //   error:(err)=>{console.log(err)},
  //   complete:()=>{
  //     console.log(this.arr);
  //     for(let i in this.arr)
  //     {
  //       this.arr[i]+=1000;
  //     }
  //     console.log(this.arr)
  // }
  // })
  // ,5000)
  // }

  // --------------SUBJECTS----------------
  // --* first create service file for it

  // ---------simple subject(simple example)-------
  // ngOnInit(): void {
  // let mySubject = new Subject<number>();
  // mySubject.subscribe(value => console.log("Subscriber 1:", value));
  // mySubject.next(10);
  // mySubject.next(20);
  // mySubject.subscribe(value => console.log("Subscriber 2:", value));
  // mySubject.next(30);
  // }

  // -------1..simple subject (subscribed to the subject written in "subjectservice" file )---------
  // constructor(private ts:Subjectservice){}

  // todos:any=[];
  // ngOnInit(): void {
  //   console.log("sample subject c2");
  //   this.ts.todoList.subscribe(
  //     // (data:any)=>{console.log(data)
  //       (data:any)=>{this.todos=data}
  //     // }
  //   )
  //   this.ts.sendTodos();
  // }

  // -------2..Behavior subject---------
  // ..has routerlinks.. displays in rxjs.html

  //------------------3..Replay Subject-------------- --
  // constructor(private ts:Subjectservice){}
  // sub:any;

  // ngOnInit(): void {
  // this.ts.bs.subscribe(
  //   (data)=>{console.log(data)}
  // )
  // this.ts.rs.subscribe(
  //   (data)=>{console.log(data)}
  // )
  // setTimeout( ()=>{
  // this.sub=this.ts.rs.subscribe(
  // (data)=>{console.log(data)}
  // )}
  //  ,1000)
  // }

  // subscribe(){
  //   this.sub.next("replay sub 5")
  // this.sub.next("replay sub 6")
  // this.sub.next("replay sub 7")
  // }

  //------------------3..Async Subject-------------- --

  // async:any;
  // constructor(private ts:Subjectservice){}
  // ngOnInit(): void {
  //    setTimeout( ()=>{
  //    this.async=this.ts.as.subscribe(
  //   (data)=>{console.log(data)},

  //   )}
  //  ,1000)
  // }

  // asyncsub(){
  //   this.async.next("async subject");
  //   this.ts.as.complete();
  // }

  // ------------OPERATORS----------

  ngOnInit(): void {
    console.log('---of operator---');
    of(10, 100).subscribe((data) => {
      console.log('numbers', data);
    });
    of('hii', 'hello').subscribe((data) => {
      console.log('strings', data);
    });
    of(10, 'hii').subscribe((data) => {
      console.log('number,string', data);
    });
    of([1, 2]).subscribe((data) => {
      console.log('num array', data);
    });
    of(['arrstr1', 'arrstr2']).subscribe((data) => {
      console.log('string array', data);
    });

    console.log('---from operator---');

    from([1, 2]).subscribe((data) => {
      console.log('num array', data);
    });
    from(['arrstr1', 'arrstr2']).subscribe((data) => {
      console.log('string array', data);
    });

    console.log('---range operator---');
    range(5, 10).subscribe((data) => {
      console.log('num array', data);
    });
    range(5).subscribe((data) => {
      console.log('num array', data);
    });

    // console.log("---interval operator---");
    //  interval(1000).subscribe(
    //   (data)=>{console.log("num array",data)}
    // )

    // ----------pipeable operators----------

    // --map()--
    console.log('--map()--');
    let maps = of(1, 2, 3).pipe(
      map((data) => {
        return data * 2;
      })
    );
    maps.subscribe((data) => {
      console.log(data);
    });

    console.log('----');
    let mp = of(3, 7, 9).pipe(
      map((data) => {
        return data + 3;
      })
    );
    mp.subscribe((data) => {
      console.log(data);
    });

    // --filter()--
    console.log('--filter()--');
    let fltr = of(10, 2, 39).pipe(
      filter((data) => {
        return data >= 10;
      })
    );
    fltr.subscribe((data) => {
      console.log(data);
    });

    console.log('-----');
    let ff = of(3, 4, 1).pipe(
      filter((data) => {
        return data > 2;
      })
    );
    ff.subscribe((data) => {
      console.log(data);
    });

    //  of(1,2,7,9).pipe(
    //   filter(
    //     (data)=>{return data<5}
    //   )
    //  ).subscribe(
    //   (data)=>{console.log(data)}
    //  )

    of(4, 2, 0, 3)
      .pipe(
        filter((data) => {
          return data > 2;
        })
      )
      .subscribe((data) => {
        console.log(data);
      });

    console.log('--------Merge--------');

    // ----- merge subscription---
    this.mrgs.subscribe((data) => {
      console.log(data);
    });

    console.log('--------take--------');

    let tke = of(1, 2, 3, 4, 5)
      .pipe(
        take(4)
        //   map(
        //   (data)=>{return data*2}
        // )
      )
      .subscribe((data) => {
        console.log(data);
      });

    console.log('----displays array(take)----');
    of(1, 2, 3, 4, 5,8,7)
      .pipe(take(5))
      .subscribe((value) => {
        this.values.push(value);
        console.log(this.values);
      });

    console.log('--------pluck---------');
    this.plk.subscribe((data) => {
      console.log(data);
    });

    console.log('--disctinctuntilchanged--');

    // let duc =of(2,3,3,5,1,1).subscribe(
    //   (data)=>{console.log(data)}
    // )

    let duc = of(2, 2, 3, 3, 5, 1, 1, 2, 2)
      .pipe(distinctUntilChanged())
      .subscribe(
        (data) => {
          console.log(data);
        } //it checks previous data and
        // current as previous 2 and current 2 so don't allow to subscribe place.
        // next previous 2 and current 3, not match so allow to move subscribe place. everything is likewise
      );


// pluck using API data
     let plkk = of([
    {
      id: 1,
      name: 'Leanne Graham',
     
    },
    {
      id: 1,
      name: 'Leanne Graham',
    },
    {
      id: 3,
      name: 'Clementine Bauch',
    },
     {
      id: 4,
      name: 'Clementine Bauch ray',
    },
  ]).pipe(distinctUntilChanged()).subscribe(
    (data)=>{console.log(data);   
    }
  )

  //to print specific array in array of objects
//  plk.subscribe(
//     (data)=>{console.log(data)}
//   )











  }

  // -----merge observable creations--
  mrg1 = of('hii', 2, 3);
  mrg2 = from(['hii', 5, 6]);
  mrg3 = range(5, 3);
  // mrg4=interval(10);
  mrgs = merge(this.mrg1, this.mrg2, this.mrg3);

  @ViewChild('btn') b: any;
  @ViewChild('inpt') i: any;
  @ViewChild('dbnce') bnc: any;
  @ViewChild('clk') ck: any;

  ngAfterViewInit(): void {

    console.log('--------fromEvent (used on button)--------');
    fromEvent(this.b.nativeElement, 'click').subscribe((data) => {
      console.log(data);
    });

    console.log('--------fromEvent (used on input field)--------');
    fromEvent(this.i.nativeElement, 'keyup').subscribe((data: any) => {
      console.log(data.target.value);
    });

    console.log('-----------debounceTime()-----------');
    fromEvent(this.bnc.nativeElement, 'keyup')
      .pipe(debounceTime(1000))
      .subscribe((data: any) => {
        console.log(data.target.value);
      });
  }

  // -------------skip()------------
  plk = from([
    {
      id: 1,
      name: 'Leanne Graham',
      username: 'Bret',
      email: 'Sincere@april.biz',
      address: {
        street: 'Kulas Light',
        suite: 'Apt. 556',
        city: 'Gwenborough',
        zipcode: '92998-3874',
        geo: {
          lat: '-37.3159',
          lng: '81.1496',
        },
      },
      phone: '1-770-736-8031 x56442',
      website: 'hildegard.org',
      company: {
        name: 'Romaguera-Crona',
        catchPhrase: 'Multi-layered client-server neural-net',
        bs: 'harness real-time e-markets',
      },
    },
    {
      id: 2,
      name: 'Ervin Howell',
      username: 'Antonette',
      email: 'Shanna@melissa.tv',
      address: {
        street: 'Victor Plains',
        suite: 'Suite 879',
        city: 'Wisokyburgh',
        zipcode: '90566-7771',
        geo: {
          lat: '-43.9509',
          lng: '-34.4618',
        },
      },
      phone: '010-692-6593 x09125',
      website: 'anastasia.net',
      company: {
        name: 'Deckow-Crist',
        catchPhrase: 'Proactive didactic contingency',
        bs: 'synergize scalable supply-chains',
      },
    },
    {
      id: 3,
      name: 'Clementine Bauch',
      username: 'Samantha',
      email: 'Nathan@yesenia.net',
      address: {
        street: 'Douglas Extension',
        suite: 'Suite 847',
        city: 'McKenziehaven',
        zipcode: '59590-4157',
        geo: {
          lat: '-68.6102',
          lng: '-47.0653',
        },
      },
      phone: '1-463-123-4447',
      website: 'ramiro.info',
      company: {
        name: 'Romaguera-Jacobson',
        catchPhrase: 'Face to face bifurcated interface',
        bs: 'e-enable strategic applications',
      },
    }
  ])
    // .pipe (pluck('address','geo','lat'))  //pluck() operator
    .pipe(skip(2)); //skip() operator
}
