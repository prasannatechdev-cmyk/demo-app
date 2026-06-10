import { ApplicationConfig, Component, importProvidersFrom, provideBrowserGlobalErrorListeners, provideZonelessChangeDetection } from '@angular/core';
import { mapToCanActivate, provideRouter } from '@angular/router';

import { approutes } from './app.routes';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TestPipe } from './test-pipe';
// import { Testservice } from './testservice';
import { HTTP_INTERCEPTORS, provideHttpClient, withInterceptors } from '@angular/common/http';
import { UserService } from './user-service';
import { TestModule } from './test/test-module';
import { changeInterceptor } from './change-interceptor';
import { provideStore, StoreModule } from '@ngrx/store';
// import { Customdirectives } from './customdirectives';
import { userReducer } from './user.reducer';
import { provideEffects } from '@ngrx/effects';
import { UserEffects } from './user.effects';


export const appConfig: ApplicationConfig = {
  providers: [provideHttpClient(withInterceptors([changeInterceptor]) //add this while using interceptors
    ),
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideRouter(approutes),
    // importProvidersFrom(TestModule), provideStore(),
    provideStore({
        user: userReducer
    }), provideEffects([UserEffects])]
    

  }
