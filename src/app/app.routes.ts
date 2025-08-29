import { Routes } from '@angular/router';

import { LoginComponent } from './auth/logincomponent/logincomponent';

import { SignupComponent } from './auth/signupcomponent/signupcomponent';

import { CartComponent } from './cart/cart/cart';

import { PaymentComponent } from './payment/payment/payment';

import { ProductsComponent } from './products/products/products';
import { SellerComponent } from './seller/seller/seller';

export const routes: Routes = [

  { path: '', redirectTo: 'login', pathMatch: 'full' }, 

  { path: 'login', component: LoginComponent },

  { path: 'signup', component: SignupComponent },

  { path: 'products', component: ProductsComponent },     

  { path: 'cart', component: CartComponent },

  { path: 'payment', component: PaymentComponent },
   { path: 'seller', component: SellerComponent }

];
 