import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar } from '@angular/material/snack-bar';
import { TrackingService } from '../../../services/tracking.service';

@Component({
  selector: 'app-tracking',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatProgressSpinnerModule
  ],
  template: `
    <div class="tracking-container">
      <mat-card class="tracking-card">
        <mat-card-header>
          <mat-card-title>Track Your Parcel</mat-card-title>
          <mat-card-subtitle>Enter your Booking ID to track your parcel status</mat-card-subtitle>
        </mat-card-header>

        <mat-card-content>
          <form [formGroup]="trackingForm" (ngSubmit)="trackParcel()">
            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Booking ID</mat-label>
              <input matInput formControlName="bookingId" 
                     placeholder="Enter your booking ID">
              <mat-error *ngIf="trackingForm.get('bookingId')?.hasError('required')">
                Booking ID is required
              </mat-error>
            </mat-form-field>

            <div class="form-actions">
              <button mat-raised-button color="primary" 
                      type="submit" 
                      [disabled]="trackingForm.invalid || isLoading">
                <mat-spinner diameter="20" *ngIf="isLoading"></mat-spinner>
                <span *ngIf="!isLoading">Track Parcel</span>
              </button>
            </div>
          </form>

          <div *ngIf="trackingData" class="tracking-result">
            <h3>Tracking Information</h3>
            <div class="tracking-grid">
              <div class="tracking-item">
                <strong>Booking ID:</strong> {{ trackingData.bookingId }}
              </div>
              <div class="tracking-item">
                <strong>Receiver Name:</strong> {{ trackingData.receiverName }}
              </div>
              <div class="tracking-item">
                <strong>Receiver Address:</strong> {{ trackingData.receiverAddress }}
              </div>
              <div class="tracking-item">
                <strong>Booking Date:</strong> {{ trackingData.createdAt | date:'medium' }}
              </div>
              <div class="tracking-item">
                <strong>Status:</strong> 
                <span class="status-badge" [class]="'status-' + trackingData.parcelStatus.toLowerCase()">
                  {{ trackingData.parcelStatus }}
                </span>
              </div>
            </div>
          </div>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`
  :host {
    display: block;
    min-height: 100vh;
    background: linear-gradient(-45deg, #4facfe, #00c6fb, #2563eb, #1e40af);
    background-size: 400% 400%;
    animation: gradientFlow 15s ease infinite;
  }

  @keyframes gradientFlow {
    0% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
  }

  .tracking-container {
    padding: 30px;
    max-width: 700px;
    margin: 60px auto;
    background: rgba(255, 255, 255, 0.95);
    border-radius: 16px;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
    animation: fadeIn 0.5s ease-out;
  }

  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }

  .tracking-card {
    margin-bottom: 20px;
  }

  .full-width {
    width: 100%;
    margin-bottom: 20px;
  }

  .form-actions {
    display: flex;
    justify-content: center;
    margin-top: 20px;
  }

  .form-actions button {
    background-color: #2563eb;
    color: white;
    font-weight: 500;
    padding: 10px 20px;
    border-radius: 6px;
    border: none;
    cursor: pointer;
    transition: background-color 0.3s ease;
  }

  .form-actions button:hover {
    background-color: #1e40af;
  }

  .tracking-result {
    margin-top: 30px;
    padding: 20px;
    background-color: #f0f4ff;
    border-radius: 12px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.05);
  }

  .tracking-result h3 {
    color: #1976d2;
    margin-bottom: 20px;
    font-weight: 600;
    border-bottom: 2px solid #1976d2;
    padding-bottom: 5px;
  }

  .tracking-grid {
    display: grid;
    gap: 15px;
  }

  .tracking-item {
    padding: 12px;
    background-color: white;
    border-radius: 8px;
    border-left: 4px solid #1976d2;
    box-shadow: 0 2px 6px rgba(0,0,0,0.06);
    font-size: 0.95rem;
    color: #333;
  }

  .status-badge {
    padding: 6px 10px;
    border-radius: 999px;
    font-weight: bold;
    text-transform: uppercase;
    font-size: 12px;
    display: inline-block;
    letter-spacing: 0.5px;
  }

  .status-new { background-color: #e3f2fd; color: #1976d2; }
  .status-booked { background-color: #e8f5e8; color: #2e7d32; }
  .status-in_transit { background-color: #fff3e0; color: #f57c00; }
  .status-delivered { background-color: #e8f5e8; color: #2e7d32; }
  .status-cancelled { background-color: #ffebee; color: #c62828; }

  @media (max-width: 768px) {
    .tracking-container {
      padding: 20px;
      margin: 40px 15px;
    }
  }
`]

})
export class TrackingComponent {
  trackingForm: FormGroup;
  isLoading = false;
  trackingData: any = null;

  constructor(
    private fb: FormBuilder,
    private trackingService: TrackingService,
    private snackBar: MatSnackBar
  ) {
    this.trackingForm = this.fb.group({
      bookingId: ['', Validators.required]
    });
  }

  trackParcel() {
    if (this.trackingForm.valid) {
      this.isLoading = true;
      const bookingId = this.trackingForm.get('bookingId')?.value;

      this.trackingService.trackCustomerBooking(bookingId).subscribe({
        next: (response) => {
          this.isLoading = false;
          if (response.success) {
            this.trackingData = response.booking;
          } else {
            this.snackBar.open(response.message || 'Tracking failed', 'Close', { duration: 3000 });
          }
        },
        error: (error) => {
          this.isLoading = false;
          this.snackBar.open('Tracking failed. Please try again.', 'Close', { duration: 3000 });
        }
      });
    }
  }
} 