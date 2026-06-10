import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
import { Lazy1Module } from './app/lazy1/lazy1-module';

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));


  