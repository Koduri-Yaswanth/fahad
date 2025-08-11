import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatSelectModule } from '@angular/material/select';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatProgressSpinnerModule,
    MatSelectModule,
    MatDialogModule,
    MatIconModule
  ],
  template: `
    <div class="register-container">
      <mat-card class="register-card">
        <mat-card-header>
          <mat-card-title>{{ getRoleTitle() }} Registration</mat-card-title>
          <mat-card-subtitle>Create your account to start booking courier services</mat-card-subtitle>
        </mat-card-header>

        <mat-card-content>
          <form [formGroup]="registerForm" (ngSubmit)="register()" class="register-form">
            <!-- Role Selection at the top -->
            <div class="form-row">
              <mat-form-field appearance="outline" class="full-width">
                <mat-label>Select Role</mat-label>
                <mat-select formControlName="role">
                  <mat-option value="CUSTOMER">Customer</mat-option>
                  <mat-option value="OFFICER">Officer</mat-option>
                </mat-select>
                <mat-error *ngIf="registerForm.get('role')?.hasError('required')">
                  Please select a role
                </mat-error>
              </mat-form-field>
            </div>

            <div class="form-row">
              <mat-form-field appearance="outline" class="full-width">
                <mat-label>{{ getRoleTitle() }} Name</mat-label>
                <input matInput formControlName="customerName" placeholder="Enter your full name">
                <mat-error *ngIf="registerForm.get('customerName')?.hasError('required')">
                  Name is required
                </mat-error>
                <mat-error *ngIf="registerForm.get('customerName')?.hasError('minlength')">
                  Name must be at least 2 characters
                </mat-error>
              </mat-form-field>
            </div>

            <div class="form-row">
              <mat-form-field appearance="outline" class="full-width">
                <mat-label>Email</mat-label>
                <input matInput formControlName="email" type="email" placeholder="Enter your email">
                <mat-error *ngIf="registerForm.get('email')?.hasError('required')">
                  Email is required
                </mat-error>
                <mat-error *ngIf="registerForm.get('email')?.hasError('email') || registerForm.get('email')?.hasError('invalidEmailFormat')">
                  Please enter a valid email format (e.g., user&#64;example.com)
                </mat-error>
                <mat-error *ngIf="registerForm.get('email')?.hasError('invalidEmailDomain')">
                  Please enter a valid email domain
                </mat-error>
                <mat-error *ngIf="registerForm.get('email')?.hasError('emailExists')">
                  This email is already registered. Please use a different email.
                </mat-error>
              </mat-form-field>
            </div>

            <div class="form-row">
              <mat-form-field appearance="outline" class="country-code">
                <mat-label>Country Code</mat-label>
                <input matInput formControlName="countryCode" placeholder="+91">
                <mat-error *ngIf="registerForm.get('countryCode')?.hasError('required')">
                  Country code is required
                </mat-error>
              </mat-form-field>

              <mat-form-field appearance="outline" class="mobile-number">
                <mat-label>Mobile Number</mat-label>
                <input matInput formControlName="mobileNumber" placeholder="Enter 10-digit mobile number">
                <mat-error *ngIf="registerForm.get('mobileNumber')?.hasError('required')">
                  Mobile number is required
                </mat-error>
                <mat-error *ngIf="registerForm.get('mobileNumber')?.hasError('pattern')">
                  Mobile number must be 10 digits starting with 6-9
                </mat-error>
                <mat-error *ngIf="registerForm.get('mobileNumber')?.hasError('minlength')">
                  Mobile number must be 10 digits
                </mat-error>
                <mat-error *ngIf="registerForm.get('mobileNumber')?.hasError('maxlength')">
                  Mobile number must be 10 digits
                </mat-error>
              </mat-form-field>
            </div>

            <div class="form-row">
              <mat-form-field appearance="outline" class="full-width">
                <mat-label>Address</mat-label>
                <textarea matInput formControlName="address" rows="3" placeholder="Enter your complete address"></textarea>
                <mat-error *ngIf="registerForm.get('address')?.hasError('required')">
                  Address is required
                </mat-error>
                <mat-error *ngIf="registerForm.get('address')?.hasError('minlength')">
                  Address must be at least 10 characters
                </mat-error>
              </mat-form-field>
            </div>

            <!-- Get Updates Dropdown -->
            <div class="form-row">
              <mat-form-field appearance="outline" class="full-width">
                <mat-label>Get Updates Via</mat-label>
                <mat-select formControlName="getUpdatesVia">
                  <mat-option value="EMAIL">Email</mat-option>
                  <mat-option value="SMS">SMS</mat-option>
                  <mat-option value="BOTH">Both</mat-option>
                </mat-select>
                <mat-error *ngIf="registerForm.get('getUpdatesVia')?.hasError('required')">
                  Please select how you want to receive updates
                </mat-error>
              </mat-form-field>
            </div>

            <div class="form-row">
              <mat-form-field appearance="outline" class="full-width">
                <mat-label>Password</mat-label>
                <input matInput [type]="showPassword ? 'text' : 'password'" 
                       formControlName="password" placeholder="Enter password"
                       (input)="checkPasswordMatch()">
                <button mat-icon-button matSuffix (click)="togglePasswordVisibility()" 
                        [attr.aria-label]="'Hide password'" [attr.aria-pressed]="showPassword">
                  <mat-icon>{{ showPassword ? 'visibility_off' : 'visibility' }}</mat-icon>
                </button>
                <mat-error *ngIf="registerForm.get('password')?.hasError('required')">
                  Password is required
                </mat-error>
                <mat-error *ngIf="registerForm.get('password')?.hasError('minlength')">
                  Password must be at least 6 characters
                </mat-error>
                <mat-error *ngIf="registerForm.get('password')?.hasError('pattern')">
                  Password must contain uppercase, lowercase, number, and special character
                </mat-error>
              </mat-form-field>
            </div>

            <div class="form-row">
              <mat-form-field appearance="outline" class="full-width">
                <mat-label>Confirm Password</mat-label>
                <input matInput [type]="showConfirmPassword ? 'text' : 'password'" 
                       formControlName="confirmPassword" placeholder="Confirm password"
                       (input)="checkPasswordMatch()">
                <button mat-icon-button matSuffix (click)="toggleConfirmPasswordVisibility()" 
                        [attr.aria-label]="'Hide confirm password'" [attr.aria-pressed]="showConfirmPassword">
                  <mat-icon>{{ showConfirmPassword ? 'visibility_off' : 'visibility' }}</mat-icon>
                </button>
                <mat-error *ngIf="registerForm.get('confirmPassword')?.hasError('required')">
                  Confirm password is required
                </mat-error>
                <mat-error *ngIf="registerForm.get('confirmPassword')?.hasError('passwordMismatch')">
                  Passwords do not match
                </mat-error>
              </mat-form-field>
            </div>

            <!-- Password Match Indicator -->
            <div class="password-match-indicator" *ngIf="registerForm.get('confirmPassword')?.value">
              <div class="match-status" [class.matched]="passwordsMatch" [class.mismatched]="!passwordsMatch">
                <mat-icon>{{ passwordsMatch ? 'check_circle' : 'error' }}</mat-icon>
                <span>{{ passwordsMatch ? 'Passwords match' : 'Passwords do not match' }}</span>
              </div>
            </div>

            <div class="form-actions">
              <button mat-raised-button color="primary" 
                      type="submit" 
                      [disabled]="registerForm.invalid || isLoading"
                      class="register-button">
                <mat-spinner diameter="20" *ngIf="isLoading"></mat-spinner>
                <span *ngIf="!isLoading">Register</span>
              </button>
            </div>
          </form>

          <div class="login-link">
            <p>Already have an account? <a routerLink="/login" class="login-link-text">Login here</a></p>
          </div>
        </mat-card-content>
      </mat-card>
    </div>

    <!-- Success Popup Dialog -->
    <div *ngIf="showSuccessPopup" class="success-popup-overlay">
      <div class="success-popup">
        <div class="success-header">
          <h2>🎉 Registration Successful!</h2>
        </div>
        <div class="success-content">
          <div class="user-info">
            <p><strong>Name:</strong> {{ registrationData?.customerName }}</p>
            <p><strong>Email:</strong> {{ registrationData?.email }}</p>
            <p><strong>{{ registrationData?.role === 'CUSTOMER' ? 'Customer' : 'Officer' }} ID:</strong> {{ registrationData?.uniqueId }}</p>
          </div>
          <div class="success-message">
            <p>Your account has been created successfully!</p>
            <p>Please use your {{ registrationData?.role === 'CUSTOMER' ? 'Customer' : 'Officer' }} ID to login.</p>
          </div>
        </div>
        <div class="success-actions">
          <button mat-raised-button color="primary" (click)="goToLogin()">
            Go to Login
          </button>
        </div>
      </div>
    </div>
  `,
  styles: [`
  /* Page Background */
  :host {
    display: block;
    min-height: 100vh;
    background: linear-gradient(-45deg, #4facfe, #00c6fb, #2563eb, #1e40af);
    background-size: 400% 400%;
    animation: regBgShift 12s ease infinite;
  }

  @keyframes regBgShift {
    0% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
  }

  /* Main Register Container */
  .register-container {
    padding: 20px;
    max-width: 650px;
    margin: 60px auto;
    background: rgba(255, 255, 255, 0.95);
    border-radius: 16px;
    box-shadow: 0 8px 32px rgba(0,0,0,0.15);
    border: 1px solid rgba(0,0,0,0.05);
    animation: fadeInReg 0.8s ease forwards;
  }

  @keyframes fadeInReg {
    from { opacity: 0; transform: translateY(30px); }
    to { opacity: 1; transform: translateY(0); }
  }

  .register-card {
    margin-bottom: 20px;
  }

  .register-form {
    margin-top: 20px;
  }

  .form-row {
    display: flex;
    gap: 20px;
    margin-bottom: 20px;
  }

  .country-code {
    flex: 0 0 120px;
  }

  .mobile-number {
    flex: 1;
  }

  .full-width {
    width: 100%;
  }

  .full-width input, 
  .full-width select {
    width: 100%;
    padding: 12px 15px;
    border-radius: 10px;
    border: 1px solid #d1d5db;
    background: white;
    color: #0f172a;
    font-size: 1em;
    transition: all 0.3s ease;
  }

  .full-width input:focus, 
  .full-width select:focus {
    border-color: #4facfe;
    box-shadow: 0 0 0 2px rgba(79,172,254,0.25);
    outline: none;
  }

  .form-actions {
    display: flex;
    justify-content: center;
    margin-top: 30px;
  }

  .register-button {
    padding: 12px 30px;
    font-size: 1.05rem;
    font-weight: 600;
    border-radius: 50px;
    border: none;
    background: linear-gradient(135deg, #4facfe, #00f2fe);
    color: white;
    box-shadow: 0 5px 20px rgba(0, 242, 254, 0.3);
    transition: all 0.3s ease;
  }

  .register-button:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(0, 242, 254, 0.4);
  }

  .login-link {
    text-align: center;
    margin-top: 30px;
  }

  .login-link-text {
    color: #2563eb;
    text-decoration: none;
    font-weight: 500;
    padding: 8px 16px;
    border-radius: 4px;
    transition: all 0.3s ease;
  }

  .login-link-text:hover {
    background-color: rgba(37, 99, 235, 0.08);
    text-decoration: underline;
  }

  /* Success Popup Styles */
  .success-popup-overlay {
    position: fixed;
    top: 0; left: 0;
    width: 100%; height: 100%;
    background-color: rgba(0, 0, 0, 0.5);
    display: flex; justify-content: center; align-items: center;
    z-index: 1000;
  }

  .success-popup {
    background: white;
    border-radius: 12px;
    padding: 30px;
    max-width: 500px;
    width: 90%;
    text-align: center;
    box-shadow: 0 10px 30px rgba(0,0,0,0.3);
  }

  .success-header h2 {
    color: #22c55e;
    margin: 0 0 20px 0;
    font-size: 1.8rem;
  }

  .success-content {
    margin-bottom: 30px;
  }

  .user-info {
    background-color: #f9fafb;
    padding: 20px;
    border-radius: 8px;
    margin-bottom: 20px;
    text-align: left;
  }

  .user-info p {
    margin: 8px 0;
    font-size: 1rem;
    color: #374151;
  }

  .success-message {
    color: #6b7280;
    font-size: 1rem;
  }

  .success-message p {
    margin: 5px 0;
  }

  .success-actions {
    display: flex;
    justify-content: center;
  }

  .success-actions button {
    padding: 12px 30px;
    font-size: 1.05rem;
    border-radius: 50px;
    background: linear-gradient(135deg, #4facfe, #00f2fe);
    border: none;
    color: white;
    font-weight: 600;
    box-shadow: 0 5px 20px rgba(0, 242, 254, 0.3);
    transition: all 0.3s ease;
  }

  .success-actions button:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(0, 242, 254, 0.4);
  }

  /* Password Match Indicator Styles */
  .password-match-indicator {
    margin: 10px 0;
    padding: 10px;
    border-radius: 4px;
    font-size: 0.9rem;
  }

  .match-status {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .match-status.matched {
    color: #22c55e;
    background-color: #ecfdf5;
    padding: 8px 12px;
    border-radius: 4px;
    border-left: 4px solid #22c55e;
  }

  .match-status.mismatched {
    color: #f43f5e;
    background-color: #fef2f2;
    padding: 8px 12px;
    border-radius: 4px;
    border-left: 4px solid #f43f5e;
  }

  .match-status mat-icon {
    font-size: 18px;
    width: 18px;
    height: 18px;
  }

  /* Password field button styles */
  .mat-form-field-suffix button {
    color: #6b7280;
    transition: color 0.3s ease;
  }

  .mat-form-field-suffix button:hover {
    color: #2563eb;
  }
`]


})
export class RegisterComponent {
  registerForm: FormGroup;
  isLoading = false;
  showSuccessPopup = false;
  registrationData: any;
  showPassword = false;
  showConfirmPassword = false;
  passwordsMatch = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private snackBar: MatSnackBar,
    private dialog: MatDialog
  ) {
    this.registerForm = this.fb.group({
      customerName: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email, this.emailFormatValidator()]],
      mobileNumber: ['', [
        Validators.required, 
        Validators.pattern(/^[6-9]\d{9}$/),
        Validators.minLength(10),
        Validators.maxLength(10)
      ]],
      password: ['', [
        Validators.required,
        Validators.minLength(6),
        Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]+$/)
      ]],
      confirmPassword: ['', Validators.required],
      countryCode: ['+91', Validators.required],
      address: ['', [Validators.required, Validators.minLength(10)]],
      role: ['CUSTOMER', Validators.required],
      getUpdatesVia: ['EMAIL', Validators.required]
    }, { validators: this.passwordMatchValidator });
  }

  // Custom email format validator
  emailFormatValidator() {
    return (control: any) => {
      const email = control.value;
      if (!email) return null;
      
      // Basic email format validation
      const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
      if (!emailRegex.test(email)) {
        return { invalidEmailFormat: true };
      }
      
      // Check for common email providers and valid domains
      const domain = email.split('@')[1];
      if (domain && domain.length < 3) {
        return { invalidEmailDomain: true };
      }
      
      return null;
    };
  }

  passwordMatchValidator(form: FormGroup) {
    const password = form.get('password');
    const confirmPassword = form.get('confirmPassword');
    
    if (password && confirmPassword && password.value !== confirmPassword.value) {
      confirmPassword.setErrors({ passwordMismatch: true });
      return { passwordMismatch: true };
    }
    
    return null;
  }

  togglePasswordVisibility() {
    this.showPassword = !this.showPassword;
  }

  toggleConfirmPasswordVisibility() {
    this.showConfirmPassword = !this.showConfirmPassword;
  }

  checkPasswordMatch() {
    const password = this.registerForm.get('password')?.value;
    const confirmPassword = this.registerForm.get('confirmPassword')?.value;
    
    if (confirmPassword) {
      this.passwordsMatch = password === confirmPassword;
      
      // Update form validation
      if (password !== confirmPassword) {
        this.registerForm.get('confirmPassword')?.setErrors({ passwordMismatch: true });
      } else {
        this.registerForm.get('confirmPassword')?.setErrors(null);
      }
    } else {
      this.passwordsMatch = false;
    }
  }

  register() {
    if (this.registerForm.valid) {
      this.isLoading = true;
      const registerData = this.registerForm.value;

      console.log('Registering user:', registerData);

      this.authService.register(registerData).subscribe({
        next: (response: any) => {
          this.isLoading = false;
          console.log('Registration response:', response);
          
          if (response.success) {
            this.registrationData = response; // Store the entire response
            this.showSuccessPopup = true;
          } else {
            // Handle specific error messages
            let errorMessage = response.message || 'Registration failed';
            if (errorMessage.includes('Email already registered')) {
              errorMessage = 'This email is already registered. Please use a different email or try logging in.';
              // Clear the email field to help user
              this.registerForm.get('email')?.setValue('');
            }
            this.snackBar.open(errorMessage, 'Close', { duration: 5000 });
          }
        },
        error: (error: any) => {
          this.isLoading = false;
          console.error('Registration error:', error);
          
          let errorMessage = 'Registration failed. Please try again.';
          
          // Handle specific HTTP errors
          if (error.status === 400) {
            if (error.error && error.error.message) {
              errorMessage = error.error.message;
              if (errorMessage.includes('Email already registered')) {
                errorMessage = 'This email is already registered. Please use a different email or try logging in.';
                // Clear the email field to help user
                this.registerForm.get('email')?.setValue('');
              }
            }
          } else if (error.status === 409) {
            errorMessage = 'This email is already registered. Please use a different email or try logging in.';
            // Clear the email field to help user
            this.registerForm.get('email')?.setValue('');
          }
          
          this.snackBar.open(errorMessage, 'Close', { duration: 5000 });
        }
      });
    } else {
      this.snackBar.open('Please fill all fields correctly', 'Close', { duration: 3000 });
    }
  }

  goToLogin() {
    this.router.navigate(['/login']);
  }

  getRoleTitle(): string {
    const role = this.registerForm.get('role')?.value;
    return role === 'CUSTOMER' ? 'Customer' : 'Officer';
  }
} 