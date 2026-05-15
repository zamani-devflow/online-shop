import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Product } from './product.service';

export interface CartItem {
  product: Product;
  quantity: number;
}

@Injectable({ providedIn: 'root' })
export class CartService {
  private items = new BehaviorSubject<CartItem[]>([]);
  items$ = this.items.asObservable();

  addToCart(product: Product) {
    const current = this.items.getValue();
    const existing = current.find(item => item.product.id === product.id);
    if (existing) {
      existing.quantity++;
    } else {
      current.push({ product, quantity: 1 });
    }
    this.items.next(current);
  }

  getTotal(): number {
    return this.items.getValue().reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  }

  // Neu: Gibt den aktuellen Warenkorb-Inhalt zurück
  getItems(): CartItem[] {
    return this.items.getValue();
  }

  // Neu: Leert den Warenkorb
  clearCart(): void {
    this.items.next([]);
  }
}