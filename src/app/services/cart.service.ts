import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Chocolate } from '../models/chocolate.model';

export interface CartItem {
  id: number;
  title: string;
  price: number;
  image?: string;
  quantity: number;
}

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cartItems = new BehaviorSubject<CartItem[]>([]);
  cartItems$ = this.cartItems.asObservable();

  constructor() {
    const storedCart = localStorage.getItem('cart');
    if (storedCart) {
      this.cartItems.next(JSON.parse(storedCart));
    }
  }

  private saveCart() {
    localStorage.setItem('cart', JSON.stringify(this.cartItems.value));
  }

  getCart() {
    return this.cartItems.value;
  }

  addToCart(product: Chocolate, quantity: number = 1) {
    const cart = this.cartItems.value;
    const existing = cart.find(i => i.id === product.id);

    if (existing) {
      existing.quantity += quantity;
    } else {
      cart.push({
        id: product.id,
        title: product.title,
        price: product.price,
        image: product.image,
        quantity: quantity,
      });
    }

    this.cartItems.next([...cart]);
    this.saveCart();
  }

  removeFromCart(id: number) {
    const updated = this.cartItems.value.filter(i => i.id !== id);
    this.cartItems.next(updated);
    this.saveCart();
  }

  clearCart() {
    this.cartItems.next([]);
    localStorage.removeItem('cart');
  }

  getTotal() {
    return this.cartItems.value.reduce((acc, item) => acc + item.price * item.quantity, 0);
  }
}
