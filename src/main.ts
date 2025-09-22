// import { bootstrapApplication } from '@angular/platform-browser';

// import { AppComponent } from './app/app.component'; //so this oneis calling the app.component then we call other components from it

// bootstrapApplication(AppComponent).catch((err) => console.error(err));

import { platformBrowserDynamic } from "@angular/platform-browser-dynamic";
import { AppModule } from "./app/app.module";
platformBrowserDynamic().bootstrapModule(AppModule)