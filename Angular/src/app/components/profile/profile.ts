import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [],
  template: `
    @if (user) {
      <div class="card">
        <h2>Profile</h2>
        <p><b>Name:</b> {{user.name}}</p>
        <p><b>Email:</b> {{user.email}}</p>
        <button (click)="auth.logout(); router.navigate(['/login'])">Logout</button>
      </div>
    }
  `
})
export class ProfileComponent {
  user: any;
  constructor(public auth: AuthService, public router: Router) {
    this.user = this.auth.getUser();
  }
}
