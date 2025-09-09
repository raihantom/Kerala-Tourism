import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';

// This is the standard entry point for a modern standalone Angular application.
// It finds your main AppComponent and provides it with the configuration
// from app.config.ts, which includes the router and HttpClient.
bootstrapApplication(AppComponent, appConfig)
  .catch((err) => console.error(err));