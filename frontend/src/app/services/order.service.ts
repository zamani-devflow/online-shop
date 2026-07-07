import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface OrderItem {
  productId: number;
  quantity: number;
}

export interface OrderRequest {
  shippingAddress: string;
  discountCode?: string;
  items: OrderItem[];
}

export interface Order {
  id: number;
  totalAmount: number;
  discountAmount: number;
  finalAmount: number;
  status: string;
  shippingAddress: string;
  orderDate?: string;
}

@Injectable({ providedIn: 'root' })
export class OrderService {
  private apiUrl = 'http://localhost:8080/api/orders';

  constructor(private http: HttpClient) {}

  createOrder(orderRequest: OrderRequest): Observable<Order> {
    return this.http.post<Order>(this.apiUrl, orderRequest);
  }

  simulatePayment(orderId: number): Observable<Order> {
    return this.http.post<Order>(`${this.apiUrl}/${orderId}/simulate-payment`, {});
  }

  getUserOrders(): Observable<Order[]> {
    return this.http.get<Order[]>(this.apiUrl);
  }

  // Neue Methode für Bestelldetails
  getOrderDetails(orderId: number): Observable<OrderDetails> {
    return this.http.get<OrderDetails>(`${this.apiUrl}/${orderId}`);
  }
}

// Neue Interfaces (außerhalb der Klasse)
export interface OrderDetails {
  id: number;
  orderDate: string;
  totalAmount: number;
  discountAmount: number;
  finalAmount: number;
  status: string;
  shippingAddress: string;
  items: OrderItemDetail[];
}

export interface OrderItemDetail {
  productName: string;
  quantity: number;
  priceAtOrder: number;
}