import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-officer-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatToolbarModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatMenuModule
  ],
  template: `
    <div class="dashboard-container">
      <mat-toolbar color="primary">
        <span>Officer Dashboard</span>
        <span class="spacer"></span>
        <button mat-icon-button [matMenuTriggerFor]="userMenu">
          <mat-icon>account_circle</mat-icon>
        </button>
        <mat-menu #userMenu="matMenu">
          <button mat-menu-item routerLink="/officer/profile">
            <mat-icon>person</mat-icon>
            <span>Profile</span>
          </button>
          <button mat-menu-item (click)="logout()">
            <mat-icon>logout</mat-icon>
            <span>Logout</span>
          </button>
        </mat-menu>
      </mat-toolbar>

      <div class="welcome-section">
        <h2>Welcome, {{ currentUser?.customerName }}!</h2>
        <p>Officer ID: {{ currentUser?.uniqueId || currentUser?.id }}</p>
      </div>

      <div class="menu-grid">
        <mat-card class="menu-card" routerLink="/officer/booking">
          <mat-card-content>
            <mat-icon>add_shopping_cart</mat-icon>
            <h3>Create Booking</h3>
            <p>Create booking on behalf of customer</p>
          </mat-card-content>
        </mat-card>

        <mat-card class="menu-card" routerLink="/officer/tracking">
          <mat-card-content>
            <mat-icon>track_changes</mat-icon>
            <h3>Tracking</h3>
            <p>Track packages</p>
          </mat-card-content>
        </mat-card>

        <mat-card class="menu-card" routerLink="/officer/delivery-status">
          <mat-card-content>
            <mat-icon>update</mat-icon>
            <h3>Delivery Status</h3>
            <p>Update delivery status</p>
          </mat-card-content>
        </mat-card>

        <mat-card class="menu-card" routerLink="/officer/pickup-scheduling">
          <mat-card-content>
            <mat-icon>schedule</mat-icon>
            <h3>Pickup Scheduling</h3>
            <p>Schedule pickups</p>
          </mat-card-content>
        </mat-card>

        <mat-card class="menu-card" routerLink="/officer/all-bookings">
          <mat-card-content>
            <mat-icon>list</mat-icon>
            <h3>View All Bookings</h3>
            <p>View all bookings</p>
          </mat-card-content>
        </mat-card>

        <mat-card class="menu-card" routerLink="/officer/cancel-booking">
          <mat-card-content>
            <mat-icon>cancel</mat-icon>
            <h3>Cancel Booking</h3>
            <p>Cancel customer bookings</p>
          </mat-card-content>
        </mat-card>

        <mat-card class="menu-card" routerLink="/officer/feedback">
          <mat-card-content>
            <mat-icon>feedback</mat-icon>
            <h3>View Feedback</h3>
            <p>View customer feedback</p>
          </mat-card-content>
        </mat-card>
      </div>
    </div>
  `,
  styles: [`
  :host {
    display: block;
    min-height: 100vh;
    background: linear-gradient(-45deg, #4facfe, #00c6fb, #2563eb, #1e40af);
    background-size: 400% 400%;
    animation: gradientBG 15s ease infinite;
  }

  @keyframes gradientBG {
    0% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
  }

  .dashboard-container {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
  }

  .spacer {
    flex: 1 1 auto;
  }

  .welcome-section {
    text-align: center;
    padding: 60px 20px 40px;
    color: white;
    animation: fadeIn 1s ease;
  }

  .welcome-section h2 {
    margin: 0 0 10px;
    font-size: 2.8rem;
    font-weight: 300;
  }

  .welcome-section p {
    margin: 0;
    font-size: 1.3rem;
    opacity: 0.95;
  }

  .menu-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 24px;
    padding: 20px;
    max-width: 1200px;
    margin: 0 auto 60px;
  }

  .menu-card {
    cursor: pointer;
    transition: transform 0.3s ease, box-shadow 0.3s ease;
    background: rgba(255, 255, 255, 0.9);
    backdrop-filter: blur(12px);
    border-radius: 16px;
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
  }

  .menu-card:hover {
    transform: translateY(-6px);
    box-shadow: 0 14px 30px rgba(0, 0, 0, 0.15);
  }

  .menu-card mat-card-content {
    text-align: center;
    padding: 30px 20px;
  }

  .menu-card mat-icon {
    font-size: 3rem;
    width: 3rem;
    height: 3rem;
    color: #1976d2;
    margin-bottom: 20px;
  }

  .menu-card h3 {
    margin: 0 0 10px;
    color: #333;
    font-size: 1.6rem;
    font-weight: 600;
  }

  .menu-card p {
    margin: 0;
    color: #555;
    font-size: 1rem;
  }

  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
  }

  @media (max-width: 768px) {
    .welcome-section h2 {
      font-size: 2rem;
    }

    .menu-grid {
      grid-template-columns: 1fr;
    }
  }
`]

})
export class OfficerDashboardComponent implements OnInit {
  currentUser: any = null;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit() {
    this.currentUser = this.authService.getCurrentUserByRole('OFFICER');
    if (!this.currentUser || !this.authService.isOfficerAuthenticated()) {
      this.router.navigate(['/login']);
    }
  }

  logout() {
    this.authService.logoutByRole('OFFICER');
    this.router.navigate(['/login']);
  }
}