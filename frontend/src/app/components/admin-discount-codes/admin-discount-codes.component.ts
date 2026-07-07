import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

interface DiscountCode {
  id: number;
  code: string;
  percentage: number;
  validFrom?: string;
  validUntil?: string;
}

@Component({
  selector: 'app-admin-discount-codes',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-discount-codes.component.html',
  styleUrls: ['./admin-discount-codes.component.css']
})
export class AdminDiscountCodesComponent implements OnInit {
  discountCodes: DiscountCode[] = [];
  showForm = false;
  formData: any = { code: '', percentage: 0, validFrom: '', validUntil: '' };
  private apiUrl = 'http://localhost:8080/api/admin/discount-codes';

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.loadCodes();
  }

  loadCodes() {
    this.http.get<DiscountCode[]>(this.apiUrl).subscribe(data => {
      this.discountCodes = data;
    });
  }

  openCreateForm() {
    this.formData = { code: '', percentage: 0, validFrom: '', validUntil: '' };
    this.showForm = true;
  }

  closeForm() {
    this.showForm = false;
  }

  saveCode() {
    const payload = { ...this.formData };
    if (!payload.validFrom) delete payload.validFrom;
    if (!payload.validUntil) delete payload.validUntil;
    this.http.post<DiscountCode>(this.apiUrl, payload).subscribe(() => {
      this.loadCodes();
      this.closeForm();
    });
  }

  deleteCode(id: number) {
    if (confirm('Rabattcode wirklich löschen?')) {
      this.http.delete(`${this.apiUrl}/${id}`).subscribe(() => {
        this.loadCodes();
      });
    }
  }
}