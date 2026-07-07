import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OrderService, Order, OrderDetails } from '../../services/order.service';

@Component({
  selector: 'app-order-history',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './order-history.component.html',
  styleUrls: ['./order-history.component.css']
})
export class OrderHistoryComponent implements OnInit {
  orders: Order[] = [];
  loading = true;
  error = '';

  constructor(private orderService: OrderService) {}

  ngOnInit() {
    this.orderService.getUserOrders().subscribe({
      next: (data) => {
        this.orders = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Bestellungen konnten nicht geladen werden.';
        this.loading = false;
        console.error(err);
      }
    });
  }

  showDetails(order: Order) {
    this.orderService.getOrderDetails(order.id).subscribe({
      next: (details: OrderDetails) => {
     let formattedDate = new Date(details.orderDate).toLocaleString('de-DE');
     let message = `Bestellung #${details.id}\nDatum: ${formattedDate}\nAdresse: ${details.shippingAddress}\nGesamt: ${details.finalAmount} €\n\nArtikel:\n`;

        details.items.forEach(item => {
          message += `${item.productName} x ${item.quantity} = ${item.priceAtOrder * item.quantity} €\n`;
        });
        alert(message);
      },
      error: (err) => {
        console.error(err);
        alert('Details konnten nicht geladen werden.');
      }
    });
  }
}