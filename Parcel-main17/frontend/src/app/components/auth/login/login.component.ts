import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatTabsModule } from '@angular/material/tabs';
import { MatIconModule } from '@angular/material/icon';
import { AuthService } from '../../../services/auth.service';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatProgressSpinnerModule,
    MatTabsModule,
    MatIconModule,
    RouterModule
  ],
  template: `
    <div class="login-container">
      <mat-card class="login-card">
        <mat-card-header>
          <mat-card-title>Courier Service Login</mat-card-title>
          <mat-card-subtitle>Welcome back! Please login to continue</mat-card-subtitle>
        </mat-card-header>

        <mat-card-content>
          <mat-tab-group>
            <mat-tab label="Customer Login">
              <form [formGroup]="customerLoginForm" (ngSubmit)="customerLogin()" class="login-form">
                <mat-form-field appearance="outline" class="full-width">
                  <mat-label>Customer ID or Email</mat-label>
                  <input matInput formControlName="email" type="text" placeholder="Enter your Customer ID or Email">
                  <mat-error *ngIf="customerLoginForm.get('email')?.hasError('required')">
                    Customer ID or Email is required
                  </mat-error>
                  <mat-error *ngIf="customerLoginForm.get('email')?.hasError('email')">
                    Please enter a valid email format
                  </mat-error>
                </mat-form-field>

                <mat-form-field appearance="outline" class="full-width">
                  <mat-label>Password</mat-label>
                  <input matInput [type]="showCustomerPassword ? 'text' : 'password'" 
                         formControlName="password" placeholder="Enter your password">
                  <button mat-icon-button matSuffix (click)="toggleCustomerPasswordVisibility()" 
                          [attr.aria-label]="'Hide password'" [attr.aria-pressed]="showCustomerPassword">
                    <mat-icon>{{ showCustomerPassword ? 'visibility_off' : 'visibility' }}</mat-icon>
                  </button>
                  <mat-error *ngIf="customerLoginForm.get('password')?.hasError('required')">
                    Password is required
                  </mat-error>
                </mat-form-field>

                <div class="form-actions">
                  <button mat-raised-button color="primary" 
                          type="submit" 
                          [disabled]="customerLoginForm.invalid || isLoading">
                    <mat-spinner diameter="20" *ngIf="isLoading"></mat-spinner>
                    <span *ngIf="!isLoading">Customer Login</span>
                  </button>
                </div>
              </form>
            </mat-tab>

            <mat-tab label="Officer Login">
              <form [formGroup]="officerLoginForm" (ngSubmit)="officerLogin()" class="login-form">
                <mat-form-field appearance="outline" class="full-width">
                  <mat-label>Officer ID or Email</mat-label>
                  <input matInput formControlName="email" type="text" placeholder="Enter your Officer ID or Email">
                  <mat-error *ngIf="officerLoginForm.get('email')?.hasError('required')">
                    Officer ID or Email is required
                  </mat-error>
                  <mat-error *ngIf="officerLoginForm.get('email')?.hasError('email')">
                    Please enter a valid email format
                  </mat-error>
                </mat-form-field>

                <mat-form-field appearance="outline" class="full-width">
                  <mat-label>Password</mat-label>
                  <input matInput [type]="showOfficerPassword ? 'text' : 'password'" 
                         formControlName="password" placeholder="Enter your password">
                  <button mat-icon-button matSuffix (click)="toggleOfficerPasswordVisibility()" 
                          [attr.aria-label]="'Hide password'" [attr.aria-pressed]="showOfficerPassword">
                    <mat-icon>{{ showOfficerPassword ? 'visibility_off' : 'visibility' }}</mat-icon>
                  </button>
                  <mat-error *ngIf="officerLoginForm.get('password')?.hasError('required')">
                    Password is required
                  </mat-error>
                </mat-form-field>

                <div class="form-actions">
                  <button mat-raised-button color="accent" 
                          type="submit" 
                          [disabled]="officerLoginForm.invalid || isLoading">
                    <mat-spinner diameter="20" *ngIf="isLoading"></mat-spinner>
                    <span *ngIf="!isLoading">Officer Login</span>
                  </button>
                </div>
              </form>
            </mat-tab>
          </mat-tab-group>

          <div class="register-link">
            <p>Don't have an account? <a routerLink="/register">Register here</a></p>
          </div>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`
  .login-container {
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 100vh;
    padding: 20px;
    background: linear-gradient(-45deg, #4facfe, #00c6fb, #2563eb, #1e40af);
    background-size: 400% 400%;
    animation: loginBgShift 12s ease infinite;
  }

  @keyframes loginBgShift {
    0% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
  }

  .login-card {
    max-width: 400px;
    width: 100%;
    background: rgba(255, 255, 255, 0.9); /* More solid white */
    border-radius: 16px;
    backdrop-filter: blur(15px);
    box-shadow: 0 8px 32px rgba(0,0,0,0.25);
    border: 1px solid rgba(0,0,0,0.08);
    padding: 30px;
    color: #0f172a; /* Dark navy text for visibility */
    animation: fadeInLogin 0.8s ease forwards;
  }

  @keyframes fadeInLogin {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }

  .login-form {
    padding: 10px 0;
  }

  .full-width {
    width: 100%;
    margin-bottom: 20px;
  }

  .full-width input {
    width: 100%;
    padding: 12px 15px;
    border-radius: 10px;
    border: 1px solid #d1d5db;
    outline: none;
    background: white;
    color: #0f172a; /* Dark text */
    font-size: 1em;
    transition: all 0.3s ease;
  }

  .full-width input::placeholder {
    color: #6b7280; /* Medium gray placeholder */
  }

  .full-width input:focus {
    border-color: #4facfe;
    box-shadow: 0 0 0 2px rgba(79,172,254,0.3);
  }

  .form-actions {
    display: flex;
    justify-content: center;
    margin-top: 20px;
  }

  .form-actions button {
    padding: 10px 20px;
    border-radius: 50px;
    background: linear-gradient(135deg, #4facfe, #00f2fe);
    border: none;
    font-size: 1em;
    font-weight: 600;
    color: white;
    cursor: pointer;
    transition: all 0.3s ease;
    box-shadow: 0 5px 20px rgba(0, 242, 254, 0.4);
  }

  .form-actions button:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(0, 242, 254, 0.5);
  }

  .register-link {
    text-align: center;
    margin-top: 20px;
    padding-top: 20px;
    border-top: 1px solid #e5e7eb;
  }

  .register-link a {
    color: #2563eb;
    text-decoration: none;
    font-weight: bold;
    transition: color 0.3s ease;
  }

  .register-link a:hover {
    text-decoration: underline;
    color: #4facfe;
  }
`]


})
export class LoginComponent {
  customerLoginForm: FormGroup;
  officerLoginForm: FormGroup;
  isLoading = false;
  showCustomerPassword = false;
  showOfficerPassword = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {
    this.customerLoginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });

    this.officerLoginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });
  }

  toggleCustomerPasswordVisibility() {
    this.showCustomerPassword = !this.showCustomerPassword;
  }

  toggleOfficerPasswordVisibility() {
    this.showOfficerPassword = !this.showOfficerPassword;
  }

  customerLogin() {
    if (this.customerLoginForm.valid) {
      this.isLoading = true;
      const loginData = this.customerLoginForm.value;

      console.log('Login attempt for:', loginData.email);

      this.authService.login(loginData).subscribe({
        next: (response) => {
          this.isLoading = false;
          console.log('Login response:', response);

          if (response.success) {
            // Store token and user info for customer
            localStorage.setItem('customer_token', response.token ?? '');
            localStorage.setItem('customer_user', JSON.stringify({
              id: response.id,
              customerName: response.customerName,
              email: response.email,
              countryCode: response.countryCode,
              mobileNumber: response.mobileNumber,
              address: response.address,
              role: response.role,
              uniqueId: response.uniqueId
            }));

            this.snackBar.open('Login successful!', 'Close', { duration: 3000 });

            // Redirect to customer dashboard
            this.router.navigate(['/customer/dashboard']);
          } else {
            this.snackBar.open(response.message || 'Login failed', 'Close', { duration: 3000 });
          }
        },
        error: (error) => {
          this.isLoading = false;
          console.error('Login error:', error);
          
          let errorMessage = 'Login failed. Please try again.';
          if (error.error && error.error.message) {
            errorMessage = error.error.message;
          }
          
          this.snackBar.open(errorMessage, 'Close', { duration: 3000 });
        }
      });
    } else {
      this.snackBar.open('Please fill all fields correctly', 'Close', { duration: 3000 });
    }
  }

  officerLogin() {
    if (this.officerLoginForm.valid) {
      this.isLoading = true;
      const loginData = this.officerLoginForm.value;

      console.log('Officer login attempt for:', loginData.email);

      this.authService.officerLogin(loginData).subscribe({
        next: (response) => {
          this.isLoading = false;
          console.log('Officer login response:', response);

          if (response.success) {
            // Store token and user info for officer
            localStorage.setItem('officer_token', response.token ?? '');
            localStorage.setItem('officer_user', JSON.stringify({
              id: response.id,
              customerName: response.customerName,
              email: response.email,
              countryCode: response.countryCode,
              mobileNumber: response.mobileNumber,
              address: response.address,
              role: response.role,
              uniqueId: response.uniqueId
            }));

            this.snackBar.open('Login successful!', 'Close', { duration: 3000 });
            this.router.navigate(['/officer/dashboard']);
          } else {
            this.snackBar.open(response.message || 'Login failed', 'Close', { duration: 3000 });
          }
        },
        error: (error) => {
          this.isLoading = false;
          console.error('Officer login error:', error);
          
          let errorMessage = 'Login failed. Please try again.';
          if (error.error && error.error.message) {
            errorMessage = error.error.message;
          }
          
          this.snackBar.open(errorMessage, 'Close', { duration: 3000 });
        }
      });
    } else {
      this.snackBar.open('Please fill all fields correctly', 'Close', { duration: 3000 });
    }
  }
} 