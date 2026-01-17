import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { NavbarComponent } from './shared/component/navbar/navbar.component';
import { FormComponent } from './shared/component/form/form.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { DashboardComponent } from './shared/component/dashboard/dashboard.component';
import{HttpClientModule} from '@angular/common/http'
import {MatIconModule} from '@angular/material/icon';
import {MatButtonModule} from '@angular/material/button';
import { AuthComponentComponent } from './shared/component/auth-component/auth-component.component';
import { FormsModule } from '@angular/forms';
import { RouterModule } from "@angular/router";
import { AppRouting } from './app-routing.module';
import { CartComponent } from './shared/component/cart/cart.component';
import { ProductComponent } from './shared/component/product/product.component';
import { CarouselModule } from 'ngx-owl-carousel-o';


@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,
    FormComponent,
    DashboardComponent,
    AuthComponentComponent,
    CartComponent,
    ProductComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    HttpClientModule,
    MatIconModule,
    MatButtonModule,
    FormsModule,
    RouterModule,
    AppRouting,
    CarouselModule
],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
