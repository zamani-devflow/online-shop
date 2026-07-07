import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule, HttpHeaders } from '@angular/common/http';

interface Product {
  id: number;
  name: string;
  price: number;
  stock: number;
}

@Component({
  selector: 'app-admin-products',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './admin-products.component.html',
  styleUrls: ['./admin-products.component.css']
})
export class AdminProductsComponent implements OnInit {
  products: Product[] = [];
  showForm = false;
  editingProduct: Product | null = null;
  formData: any = { name: '', price: 0, stock: 0 };

  private apiUrl = 'http://localhost:8080/api/admin/products';

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.loadProducts();
  }

  loadProducts() {
    this.http.get<Product[]>(this.apiUrl).subscribe(data => {
      this.products = data;
    });
  }

  openCreateForm() {
    this.editingProduct = null;
    this.formData = { name: '', price: 0, stock: 0 };
    this.showForm = true;
  }

  editProduct(product: Product) {
    this.editingProduct = product;
    this.formData = { ...product };
    this.showForm = true;
  }

  closeForm() {
    this.showForm = false;
    this.editingProduct = null;
  }

  saveProduct() {
    const token = localStorage.getItem('auth_token');
    if (!token) {
      alert('Nicht eingeloggt! Bitte logge dich neu ein.');
      return;
    }
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
    if (this.editingProduct) {
      this.http.put<Product>(`${this.apiUrl}/${this.editingProduct.id}`, this.formData, { headers }).subscribe(() => {
        this.loadProducts();
        this.closeForm();
      });
    } else {
      this.http.post<Product>(this.apiUrl, this.formData, { headers }).subscribe(() => {
        this.loadProducts();
        this.closeForm();
      });
    }
  }

  deleteProduct(id: number) {
    if (confirm('Produkt wirklich löschen?')) {
      this.http.delete(`${this.apiUrl}/${id}`).subscribe(() => {
        this.loadProducts();
      });
    }
  }
}