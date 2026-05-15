import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  email = '';
  password = '';
  errorMessage = '';

  constructor(private authService: AuthService, private router: Router) {}

  login() {
    this.authService.login({ email: this.email, password: this.password }).subscribe({
      next: (response) => {
        console.log('Login erfolgreich', response);
        this.router.navigate(['/products']); // später anpassen
      },
      error: (err) => {
        this.errorMessage = 'Login fehlgeschlagen. Bitte überprüfe deine Zugangsdaten.';
        console.error(err);
      }
    });
  }

  register() {
    // Optional: Navigation zur Registrierungsseite
    this.router.navigate(['/register']);
  }
}
