import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

interface Order {
  id: number;
  userEmail?: string;
  orderDate: string;
  finalAmount: number;
  status: string;
  shippingAddress?: string;
  items?: any[];
}

@Component({
  selector: 'app-admin-orders',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin-orders.component.html',
  styleUrls: ['./admin-orders.component.css']
})
export class AdminOrdersComponent implements OnInit {
  orders: Order[] = [];
  private apiUrl = 'http://localhost:8080/api/admin/orders';

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.loadOrders();
  }

  loadOrders() {
    this.http.get<Order[]>(this.apiUrl).subscribe(data => {
      this.orders = data;
    });
  }

  showDetails(order: Order) {
    // Einfache Anzeige der Bestelldetails (kann später durch Modal ersetzt werden)
    let message = `Bestellung #${order.id}\nDatum: ${order.orderDate}\nAdresse: ${order.shippingAddress || '-'}\nGesamt: ${order.finalAmount} €\nStatus: ${order.status}`;
    alert(message);
  }
}