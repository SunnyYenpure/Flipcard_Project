import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from './shared/component/dashboard/dashboard.component';
import { AuthComponentComponent } from './shared/component/auth-component/auth-component.component';
import { CartComponent } from './shared/component/cart/cart.component';
import { ProductComponent } from './shared/component/product/product.component';

const Approutes: Routes = [
  {
    path: '',
    component: DashboardComponent,
  },
  
  {
    path:'home',
    component:DashboardComponent
  },
  {
    path:'login',
    component:AuthComponentComponent
  },
   {
    path:'about',
    component:DashboardComponent
  },
  {
    path:'card',
    component:CartComponent
  },
//   {
//   path: 'cart/:id',
//   component: CartComponent
// },
 {
  path: ':id',
  component: ProductComponent
},



  
];

@NgModule({
  imports: [RouterModule.forRoot(Approutes)],
  exports: [],
})
export class AppRouting {}
