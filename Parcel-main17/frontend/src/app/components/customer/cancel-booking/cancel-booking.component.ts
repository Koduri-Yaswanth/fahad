import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { CancelBookingService } from '../../../services/cancel-booking.service';
import { AuthService } from '../../../services/auth.service';
import { Router } from '@angular/router';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { Inject } from '@angular/core';

@Component({
  selector: 'app-cancel-booking',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatProgressSpinnerModule,
    MatDialogModule
  ],
  template: `
    <div class="cancel-booking-container">
      <mat-card class="cancel-card">
        <mat-card-header>
          <mat-card-title>Cancel Booking</mat-card-title>
          <mat-card-subtitle>Enter your Booking ID to cancel your booking</mat-card-subtitle>
        </mat-card-header>

        <mat-card-content>
          <form [formGroup]="cancelForm" (ngSubmit)="cancelBooking()">
            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Booking ID</mat-label>
              <input matInput formControlName="bookingId" 
                     placeholder="Enter your booking ID">
              <mat-error *ngIf="cancelForm.get('bookingId')?.hasError('required')">
                Booking ID is required
              </mat-error>
            </mat-form-field>

            <div class="form-actions">
              <button mat-raised-button color="warn" 
                      type="submit" 
                      [disabled]="cancelForm.invalid || isLoading">
                <mat-spinner diameter="20" *ngIf="isLoading"></mat-spinner>
                <span *ngIf="!isLoading">Cancel Booking</span>
              </button>
            </div>
          </form>

          <div class="warning-message">
            <p><strong>Note:</strong> Only bookings with 'Booked' status can be cancelled.</p>
            <p>Cancelled bookings will be marked as 'Cancelled' and cannot be undone.</p>
          </div>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`
  /* Page Background */
  :host {
    display: block;
    min-height: 100vh;
    background: linear-gradient(-45deg, #4facfe, #00c6fb, #2563eb, #1e40af);
    background-size: 400% 400%;
    animation: cancelPageShift 12s ease infinite;
  }

  @keyframes cancelPageShift {
    0% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
  }

  .cancel-booking-container {
    padding: 20px;
    max-width: 500px;
    margin: 60px auto;
    background: rgba(255, 255, 255, 0.95);
    border-radius: 16px;
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.15);
    border: 1px solid rgba(0, 0, 0, 0.05);
    animation: fadeInCancel 0.8s ease forwards;
  }

  @keyframes fadeInCancel {
    from { opacity: 0; transform: translateY(30px); }
    to { opacity: 1; transform: translateY(0); }
  }

  .cancel-card {
    margin-bottom: 20px;
  }

  .full-width {
    width: 100%;
    margin-bottom: 20px;
  }

  .full-width input,
  .full-width select,
  .full-width textarea {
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
  .full-width select:focus,
  .full-width textarea:focus {
    border-color: #4facfe;
    box-shadow: 0 0 0 2px rgba(79, 172, 254, 0.25);
    outline: none;
  }

  .form-actions {
    display: flex;
    justify-content: center;
    margin-top: 20px;
  }

  .form-actions button {
    padding: 10px 24px;
    font-size: 1rem;
    font-weight: 600;
    border-radius: 50px;
    border: none;
    background: linear-gradient(135deg, #4facfe, #00f2fe);
    color: white;
    box-shadow: 0 5px 20px rgba(0, 242, 254, 0.3);
    transition: all 0.3s ease;
  }

  .form-actions button:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(0, 242, 254, 0.4);
  }

  .warning-message {
    margin-top: 30px;
    padding: 16px 20px;
    background-color: #fff3cd;
    border: 1px solid #ffeaa7;
    border-radius: 8px;
    color: #856404;
    font-size: 0.95em;
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.05);
  }

  .warning-message p {
    margin: 5px 0;
  }

  @media (max-width: 768px) {
    .cancel-booking-container {
      margin: 30px 10px;
    }
  }
`]

})
export class CancelBookingComponent implements OnInit {
  cancelForm: FormGroup;
  isLoading = false;

  constructor(
    private fb: FormBuilder,
    private cancelBookingService: CancelBookingService,
    private snackBar: MatSnackBar,
    private dialog: MatDialog,
    private authService: AuthService,
    private router: Router
  ) {
    this.cancelForm = this.fb.group({
      bookingId: ['', Validators.required]
    });
  }

  ngOnInit() {
    // Check if customer is properly authenticated
    const currentUser = this.authService.getCurrentUserByRole('CUSTOMER');
    const isCustomerAuthenticated = this.authService.isCustomerAuthenticated();
    
    console.log('Customer authentication check:');
    console.log('Current user:', currentUser);
    console.log('Is customer authenticated:', isCustomerAuthenticated);
    console.log('Customer token:', localStorage.getItem('customer_token'));
    console.log('Officer token:', localStorage.getItem('officer_token'));
    
    if (!currentUser || !isCustomerAuthenticated) {
      console.log('Customer not authenticated, redirecting to login');
      this.snackBar.open('Please login as a customer', 'Close', { duration: 3000 });
      this.router.navigate(['/login']);
      return;
    }
    
    console.log('Customer is authenticated:', currentUser.customerName);
  }

  cancelBooking() {
    if (this.cancelForm.valid) {
      const bookingId = this.cancelForm.get('bookingId')?.value;
      
      // Show confirmation dialog
      const dialogRef = this.dialog.open(ConfirmCancelDialog, {
        width: '400px',
        data: { bookingId }
      });

      dialogRef.afterClosed().subscribe(result => {
        if (result) {
          this.performCancellation(bookingId);
        }
      });
    }
  }

  private performCancellation(bookingId: string) {
    this.isLoading = true;

    // Debug: Check authentication before making request
    const currentUser = this.authService.getCurrentUserByRole('CUSTOMER');
    const isCustomerAuthenticated = this.authService.isCustomerAuthenticated();
    const customerToken = localStorage.getItem('customer_token');
    
    console.log('Before cancellation - Authentication check:');
    console.log('Current user:', currentUser);
    console.log('Is customer authenticated:', isCustomerAuthenticated);
    console.log('Customer token available:', !!customerToken);
    console.log('Customer token:', customerToken ? customerToken.substring(0, 50) + '...' : 'null');
    console.log('Officer token:', localStorage.getItem('officer_token'));
    console.log('Booking ID to cancel:', bookingId);

    if (!customerToken) {
      this.isLoading = false;
      console.error('No customer token found');
      this.snackBar.open('Authentication error. Please login again.', 'Close', { duration: 3000 });
      this.router.navigate(['/login']);
      return;
    }

    this.cancelBookingService.cancelCustomerBooking(bookingId).subscribe({
      next: (response) => {
        this.isLoading = false;
        console.log('Cancellation response:', response);
        if (response.success) {
          this.snackBar.open(response.message, 'Close', { duration: 5000 });
          this.cancelForm.reset();
        } else {
          this.snackBar.open(response.message || 'Cancellation failed', 'Close', { duration: 3000 });
        }
      },
      error: (error) => {
        this.isLoading = false;
        console.error('Cancellation error:', error);
        console.error('Error details:', error.error);
        console.error('Error status:', error.status);
        console.error('Error message:', error.message);
        
        let errorMessage = 'Cancellation failed. Please try again.';
        if (error.error && error.error.message) {
          errorMessage = error.error.message;
        } else if (error.status === 401) {
          errorMessage = 'Authentication failed. Please login again.';
          this.router.navigate(['/login']);
        } else if (error.status === 404) {
          errorMessage = 'Booking not found. Please check the booking ID.';
        } else if (error.status === 403) {
          errorMessage = 'You can only cancel your own bookings.';
        }
        
        this.snackBar.open(errorMessage, 'Close', { duration: 3000 });
      }
    });
  }
}

// Confirmation Dialog Component
@Component({
  selector: 'confirm-cancel-dialog',
  template: `
    <h2 mat-dialog-title>Confirm Cancellation</h2>
    <mat-dialog-content>
      <p>Are you sure you want to cancel booking <strong>{{ data.bookingId }}</strong>?</p>
      <p>This action cannot be undone.</p>
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-button mat-dialog-close>No, Keep Booking</button>
      <button mat-raised-button color="warn" [mat-dialog-close]="true">Yes, Cancel Booking</button>
    </mat-dialog-actions>
  `,
  standalone: true,
  imports: [CommonModule, MatDialogModule, MatButtonModule]
})
export class ConfirmCancelDialog {
  constructor(@Inject(MAT_DIALOG_DATA) public data: { bookingId: string }) {}
}