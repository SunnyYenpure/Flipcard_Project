// cart.service.ts
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Iproducts } from '../models/product'; // your product interface

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cartItems: Iproducts[] = [];
  private cartSubject = new BehaviorSubject<Iproducts[]>([]);

  cart$ = this.cartSubject.asObservable();

  constructor() { }

  addToCart(product: Iproducts) {
    // Check if product already exists in cart
    const existing = this.cartItems.find(item => item.variations[0].asin === product.variations[0].asin);
    if (!existing) {
      this.cartItems.push(product);
    } else {
      // optional: increase quantity if your model supports it
      console.log('Product already in cart');
    }
    this.cartSubject.next(this.cartItems);
    console.log('Cart:', this.cartItems);
  }

  getCartItems() {
    return this.cartItems;
  }

  removeFromCart(product: Iproducts) {
    this.cartItems = this.cartItems.filter(item => item.variations[0].asin !== product.variations[0].asin);
    this.cartSubject.next(this.cartItems);
  }

  clearCart() {
    this.cartItems = [];
    this.cartSubject.next(this.cartItems);
  }
}
