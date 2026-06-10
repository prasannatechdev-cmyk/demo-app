import { HttpHeaders, HttpInterceptorFn, HttpResponse } from '@angular/common/http';
import { catchError, tap, throwError } from 'rxjs';
// import { catchError, tap, throwError } from 'rxjs';

export const changeInterceptor: HttpInterceptorFn = (req, next) => {

  // interceptors
  //  1.Generator Interceptor file
  //        ng generate interceptor any-name
  //  2.Add interceptor service in root module(App Module) 
  //      providers:[{
  //       provide:HTTP_INTERCEPTORS,
  //       useClass:TestInterceptor,
  //       multi:true  //to handle multiple request then we can create any number of interceptors
  //      }
  //      ]   
  //  3.Clone http request  //then we need to clone the http request, to clone we have code in http interceptors using that code we will clone.  


  // console.log('Original Method:', req.method);
  // let token = "prasannasha123235446ganti";
  // const postReq = req.clone({
  //   method: 'POST',
  //   body: {
  //     product: "redmi note 11"
  //   }, // POST must have a body
  //   //in http request,headers is one object and 
  //   // we can keep multiple headers in that object like authorization(is token service),content type,...

  //   headers: new HttpHeaders(        //instead of writing this in all the places where http request was written where we want to perform any task then we write that here only
  //     {
  //       Authorization: `Bearer ${token}`
  //     }
  //   )

  // });

  // console.log('Modified Method:', postReq.method);



  // return next(postReq).pipe(

  //   catchError(           //executes if it is http response
  //     (e: any) => {
  //       console.log(e);
  //       if (e.status == 404) {
  //         console.log("invalid url")
  //       }
  //       return throwError("errrr..")

  //     }
  //   ),

  //   tap((e) => {
  //     if (e instanceof HttpResponse) //is used to check whether particular thing belongs to particular category or not and it prints only incase of response
  //       console.log(e)
  //   }  //tap() is used to display the data which gets from server

  //   )
  // );

 
  // -----------------------------------
let token="shaganti1234prasanna"

 const mreq=req.clone(
  {
  method:'POST',
  body:{
    users:"checking"
  },
  headers:new HttpHeaders(
  {  
    Authorization:`Bearer ${token}`,
  } 
  )   
  }
 );

//  return next(req);
 return next(mreq).pipe(
    catchError(        
      (e: any) => {
        console.log(e);
        // if (e.status == 404) {
        //   console.log("invalid url")
        // }
        return throwError("errrr..")

      }
    ),
    tap(
      (e:any)=>{
        if(e instanceof HttpResponse) 
        console.log(e)
        console.log(e.status)
      }
    )
  );

// ---------------------------------------------







  

}







//here in interceptors we can modify 
  // method, body and complete information 
  // related to that request and also the response which we get
  // generally http interceptors in angular are used to set headers 



//--------- header:.. -------
  //it is to know that from client side, only authorized person should send request.
  // will also write code at server side so that if it is valid user then sends response.
  // 'Bearer' is a keyword
  // token-- is used as an encryption key which server give and we will store it in client side and will again use it while sending request to server.