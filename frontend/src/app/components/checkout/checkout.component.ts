import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { OrderService, OrderRequest } from '../../services/order.service';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.css']
})
export class CheckoutComponent {
  shippingAddress = '';
  discountCode = '';
  orderId: number | null = null;
  paymentMessage = '';

  constructor(
    private orderService: OrderService,
    private cartService: CartService,
    private router: Router
  ) {}

  submitOrder() {
    const items = this.cartService.getItems().map(item => ({
      productId: item.product.id,
      quantity: item.quantity
    }));

    const orderRequest: OrderRequest = {
      shippingAddress: this.shippingAddress,
      discountCode: this.discountCode || undefined,
      items: items
    };

    this.orderService.createOrder(orderRequest).subscribe({
      next: (order) => {
        this.orderId = order.id;
        this.paymentMessage = 'Bestellung erfolgreich. Klicke auf "Bezahlen", um die Zahlung zu simulieren.';
      },
      error: (err) => {
        console.error(err);
        this.paymentMessage = 'Fehler bei der Bestellung.';
      }
    });
  }

  simulatePayment() {
    if (this.orderId) {
      this.orderService.simulatePayment(this.orderId).subscribe({
        next: (order) => {
          this.paymentMessage = `Zahlung simuliert! Bestellstatus: ${order.status}`;
          this.cartService.clearCart(); // optional: Warenkorb leeren
          setTimeout(() => this.router.navigate(['/products']), 2000);
        },
        error: (err) => {
          console.error(err);
          this.paymentMessage = 'Fehler bei der Zahlungssimulation.';
        }
      });
    }
  }
}
