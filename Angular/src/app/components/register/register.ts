import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, RouterModule],
  template: `
    <div class="card">
      <h2>Register</h2>
      <form #f="ngForm" (ngSubmit)="auth.register(f.value); router.navigate(['/login'])">
        <input name="name" ngModel placeholder="Name" required>
        <input name="email" ngModel placeholder="Email" required type="email">
        <input name="password" ngModel placeholder="Password" required type="password">
        <button [disabled]="f.invalid">Register</button>
      </form>
      <p>Already have an account? <a routerLink="/login">Login</a></p>
    </div>
  `
})
export class RegisterComponent {
  constructor(public auth: AuthService, public router: Router) {}
}
