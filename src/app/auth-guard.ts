// import{CanActivateFn}from '@angular/router';
// export const authGuard: CanActivateFn = (route, state) => {
//   return true;
// };








// ---JUST BLOCKING THE COMPONENT
// import { CanActivateFn } from '@angular/router';
// export const authGuard: CanActivateFn = (route, state) => {
//   return true;
// };


// -----DISPLAYING LOGIN FORM------
import { CanActivateFn, Router, UrlTree } from '@angular/router';
import { inject } from '@angular/core';

export const authGuard: CanActivateFn = (route, state): boolean | UrlTree => {
  const router = inject(Router);

  const loggedIn = false; // change to true to allow

  if (loggedIn) {
    return true; // allow navigation
  } else {
    return router.createUrlTree(['/login']); // redirect correctly
  }
};

// Explanation:

// import { CanActivateFn, Router, UrlTree } from '@angular/router';
// → Brings in features from Angular’s router library.

// CanActivateFn → a special Angular type for guard functions that control if a route can be activated.

// Router → Angular’s built-in service for navigating between routes and creating redirects.

// UrlTree → an Angular object that represents a URL path (like /login) for redirection.

// import { inject } from '@angular/core';
// → Brings in the inject function, which allows you to access Angular services (like Router) directly inside a function without a class constructor.

// export const authGuard: CanActivateFn = (route, state): boolean | UrlTree => { ... }
// → Defines and exports a guard function named authGuard.

// authGuard → the guard’s name (you’ll use it in your routes).

// CanActivateFn → ensures this function follows Angular’s guard rules.

// (route, state) → parameters Angular passes when checking a route:

// route → info about the specific route being activated (like params).

// state → the overall router state, including the URL being navigated to.

// : boolean | UrlTree → specifies what the guard can return:

// true → allow navigation.

// false → block navigation.

// UrlTree → redirect to another route.

// const router = inject(Router);
// → Uses Angular’s inject to get the Router service instance. This allows the guard to create redirects.

// const loggedIn = false;
// → A fake authentication flag. In real apps, this would come from an AuthService.

// false means the user is not logged in.

// Change to true to simulate a logged-in user.

// if (loggedIn) { return true; }
// → If the user is logged in, navigation is allowed.

// else { return router.createUrlTree(['/login']); }
// → If not logged in, create a UrlTree redirect to /login. Angular will automatically navigate there instead of opening the blocked route.


