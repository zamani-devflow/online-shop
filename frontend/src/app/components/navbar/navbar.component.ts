import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent implements OnInit {
  isLoggedIn = false;
  isAdmin = false;
  cartItemCount = 0;

  constructor(
    private authService: AuthService,
    private router: Router,
    private cartService: CartService
  ) {}

  ngOnInit() {
    // Jedes Mal, wenn sich der Login-Status ändert, aktualisieren
    this.authService.isLoggedIn().subscribe(status => {
      this.isLoggedIn = status;
      if (status) {
        const role = this.authService.getUserRole();
        this.isAdmin = (role === 'ADMIN');
        console.log('Navbar: eingeloggt, Rolle =', role);
      } else {
        this.isAdmin = false;
        console.log('Navbar: ausgeloggt');
      }
    });

    this.cartService.items$.subscribe(items => {
      this.cartItemCount = items.reduce((sum, item) => sum + item.quantity, 0);
    });
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}