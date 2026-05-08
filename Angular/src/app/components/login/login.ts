import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterModule],
  template: `
    <div class="card">
      <h2>Login</h2>
      <form #f="ngForm" (ngSubmit)="auth.login(f.value) ? router.navigate(['/profile']) : error = true">
        <input name="email" ngModel placeholder="Email" required type="email">
        <input name="password" ngModel placeholder="Password" required type="password">
        <button [disabled]="f.invalid">Login</button>
      </form>
      @if (error) {
        <p style="color:red">Invalid credentials</p>
      }
      <p>New user? <a routerLink="/register">Register</a></p>
    </div>
  `
})
export class LoginComponent {
  error = false;
  constructor(public auth: AuthService, public router: Router) {}
}
