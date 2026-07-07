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

  getItems(): CartItem[] {
    return this.items.getValue();
  }

  clearCart(): void {
    this.items.next([]);
  }

  // Neue Methode: Aktualisiert den gesamten Warenkorb (z.B. nach Mengenänderung)
  updateItems(items: CartItem[]): void {
    this.items.next(items);
  }
}