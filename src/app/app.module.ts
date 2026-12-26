import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { BlogDashboardComponent } from './component/blog-dashboard/blog-dashboard.component';
import { PassengerModule } from './passanger/passanger.module';
import{MaterialModule}from'./material/material.module';


@NgModule({
  declarations: [
    AppComponent,
    BlogDashboardComponent,

  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    PassengerModule,
    MaterialModule
  
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
