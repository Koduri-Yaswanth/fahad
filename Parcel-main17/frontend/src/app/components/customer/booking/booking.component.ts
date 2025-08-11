import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { BookingService } from '../../../services/booking.service';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-booking',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatProgressSpinnerModule,
    MatSelectModule,
    MatDatepickerModule,
    MatNativeDateModule
  ],
  template: `
    <div class="booking-container">
      <mat-card class="booking-card">
        <mat-card-header>
          <mat-card-title>Create New Booking</mat-card-title>
          <mat-card-subtitle>Fill in the details to create your courier booking</mat-card-subtitle>
        </mat-card-header>

        <mat-card-content>
          <div class="user-info" *ngIf="currentUser">
            <h3>Customer Information</h3>
            <div class="info-grid">
              <div class="info-item">
                <strong>Name:</strong> {{ currentUser.customerName }}
              </div>
              <div class="info-item">
                <strong>Email:</strong> {{ currentUser.email }}
              </div>
            </div>
          </div>

          <form [formGroup]="bookingForm" (ngSubmit)="createBooking()" class="booking-form">
            <div class="form-section">
              <h3>Receiver Details</h3>
              <div class="form-row">
                <mat-form-field appearance="outline" class="full-width">
                  <mat-label>Receiver Name</mat-label>
                  <input matInput formControlName="receiverName" placeholder="Enter receiver's full name">
                  <mat-error *ngIf="bookingForm.get('receiverName')?.hasError('required')">
                    Receiver name is required
                  </mat-error>
                </mat-form-field>
              </div>

              <div class="form-row">
                <mat-form-field appearance="outline" class="full-width">
                  <mat-label>Receiver Address</mat-label>
                  <textarea matInput formControlName="receiverAddress" rows="3" 
                           placeholder="Enter complete delivery address"></textarea>
                  <mat-error *ngIf="bookingForm.get('receiverAddress')?.hasError('required')">
                    Receiver address is required
                  </mat-error>
                </mat-form-field>
              </div>

              <div class="form-row">
                <mat-form-field appearance="outline" class="half-width">
                  <mat-label>PIN Code</mat-label>
                  <input matInput formControlName="receiverPin" placeholder="Enter 6-digit PIN code">
                  <mat-error *ngIf="bookingForm.get('receiverPin')?.hasError('required')">
                    PIN code is required
                  </mat-error>
                  <mat-error *ngIf="bookingForm.get('receiverPin')?.hasError('pattern')">
                    PIN code must be 6 digits starting with 1-9
                  </mat-error>
                  <mat-error *ngIf="bookingForm.get('receiverPin')?.hasError('minlength')">
                    PIN code must be 6 digits
                  </mat-error>
                  <mat-error *ngIf="bookingForm.get('receiverPin')?.hasError('maxlength')">
                    PIN code must be 6 digits
                  </mat-error>
                </mat-form-field>

                <mat-form-field appearance="outline" class="half-width">
                  <mat-label>Mobile Number</mat-label>
                  <input matInput formControlName="receiverMobile" placeholder="Enter 10-digit mobile number">
                  <mat-error *ngIf="bookingForm.get('receiverMobile')?.hasError('required')">
                    Mobile number is required
                  </mat-error>
                  <mat-error *ngIf="bookingForm.get('receiverMobile')?.hasError('pattern')">
                    Mobile number must be 10 digits starting with 6-9
                  </mat-error>
                  <mat-error *ngIf="bookingForm.get('receiverMobile')?.hasError('minlength')">
                    Mobile number must be 10 digits
                  </mat-error>
                  <mat-error *ngIf="bookingForm.get('receiverMobile')?.hasError('maxlength')">
                    Mobile number must be 10 digits
                  </mat-error>
                </mat-form-field>
              </div>
            </div>

            <div class="form-section">
              <h3>Pickup Details</h3>
              <div class="form-row">
                <mat-form-field appearance="outline" class="full-width">
                  <mat-label>Pickup Name</mat-label>
                  <input matInput formControlName="pickupName" placeholder="Enter pickup person's full name">
                  <mat-error *ngIf="bookingForm.get('pickupName')?.hasError('required')">
                    Pickup name is required
                  </mat-error>
                </mat-form-field>
              </div>

              <div class="form-row">
                <mat-form-field appearance="outline" class="full-width">
                  <mat-label>Pickup Address</mat-label>
                  <textarea matInput formControlName="pickupAddress" rows="3" 
                           placeholder="Enter complete pickup address"></textarea>
                  <mat-error *ngIf="bookingForm.get('pickupAddress')?.hasError('required')">
                    Pickup address is required
                  </mat-error>
                </mat-form-field>
              </div>
            </div>

            <div class="form-section">
              <h3>Parcel Details</h3>
              <div class="form-row">
                <mat-form-field appearance="outline" class="half-width">
                  <mat-label>Weight (in grams)</mat-label>
                  <input matInput type="number" formControlName="parcelWeightInGram" 
                         placeholder="Enter weight" (input)="calculateCost()">
                  <mat-error *ngIf="bookingForm.get('parcelWeightInGram')?.hasError('required')">
                    Weight is required
                  </mat-error>
                  <mat-error *ngIf="bookingForm.get('parcelWeightInGram')?.hasError('min')">
                    Weight must be at least 1 gram
                  </mat-error>
                </mat-form-field>

                <mat-form-field appearance="outline" class="half-width">
                  <mat-label>Contents Description</mat-label>
                  <input matInput formControlName="parcelContentsDescription" placeholder="Describe parcel contents">
                  <mat-error *ngIf="bookingForm.get('parcelContentsDescription')?.hasError('required')">
                    Contents description is required
                  </mat-error>
                </mat-form-field>
              </div>

              <div class="form-row">
                <mat-form-field appearance="outline" class="half-width">
                  <mat-label>Delivery Type</mat-label>
                  <mat-select formControlName="parcelDeliveryType" (selectionChange)="calculateCost()">
                    <mat-option value="STANDARD">Standard (3-5 days)</mat-option>
                    <mat-option value="EXPRESS">Express (1-2 days)</mat-option>
                    <mat-option value="SAME_DAY">Same Day</mat-option>
                  </mat-select>
                  <mat-error *ngIf="bookingForm.get('parcelDeliveryType')?.hasError('required')">
                    Delivery type is required
                  </mat-error>
                </mat-form-field>

                <mat-form-field appearance="outline" class="half-width">
                  <mat-label>Packing Preference</mat-label>
                  <mat-select formControlName="parcelPackingPreference" (selectionChange)="calculateCost()">
                    <mat-option value="BASIC">Basic Packing</mat-option>
                    <mat-option value="PREMIUM">Premium Packing</mat-option>
                  </mat-select>
                  <mat-error *ngIf="bookingForm.get('parcelPackingPreference')?.hasError('required')">
                    Packing preference is required
                  </mat-error>
                </mat-form-field>
              </div>
            </div>

            <div class="form-section">
              <h3>Pickup & Delivery Schedule</h3>
              <div class="form-row">
                <mat-form-field appearance="outline" class="half-width">
                  <mat-label>Pickup Date</mat-label>
                  <input matInput [matDatepicker]="pickupDatePicker" 
                         formControlName="pickupDate" (dateChange)="onPickupDateChange()">
                  <mat-datepicker-toggle matSuffix [for]="pickupDatePicker"></mat-datepicker-toggle>
                  <mat-datepicker #pickupDatePicker></mat-datepicker>
                  <mat-error *ngIf="bookingForm.get('pickupDate')?.hasError('required')">
                    Pickup date is required
                  </mat-error>
                  <mat-error *ngIf="bookingForm.get('pickupDate')?.hasError('invalidDate')">
                    Pickup date cannot be in the past
                  </mat-error>
                </mat-form-field>

                <mat-form-field appearance="outline" class="half-width">
                  <mat-label>Pickup Time</mat-label>
                  <input matInput type="time" formControlName="pickupTime" 
                         (input)="updatePickupDateTime()">
                  <mat-error *ngIf="bookingForm.get('pickupTime')?.hasError('required')">
                    Pickup time is required
                  </mat-error>
                </mat-form-field>
              </div>

              <div class="form-row">
                <mat-form-field appearance="outline" class="half-width">
                  <mat-label>Drop-off Date</mat-label>
                  <input matInput [matDatepicker]="dropoffDatePicker" 
                         formControlName="dropoffDate" (dateChange)="onDropoffDateChange()">
                  <mat-datepicker-toggle matSuffix [for]="dropoffDatePicker"></mat-datepicker-toggle>
                  <mat-datepicker #dropoffDatePicker></mat-datepicker>
                  <mat-error *ngIf="bookingForm.get('dropoffDate')?.hasError('required')">
                    Drop-off date is required
                  </mat-error>
                  <mat-error *ngIf="bookingForm.get('dropoffDate')?.hasError('invalidDate')">
                    Drop-off date must be after pickup date
                  </mat-error>
                </mat-form-field>

                <mat-form-field appearance="outline" class="half-width">
                  <mat-label>Drop-off Time</mat-label>
                  <input matInput type="time" formControlName="dropoffTime" 
                         (input)="updateDropoffDateTime()">
                  <mat-error *ngIf="bookingForm.get('dropoffTime')?.hasError('required')">
                    Drop-off time is required
                  </mat-error>
                </mat-form-field>
              </div>
            </div>

            <!-- Cost Calculation Section -->
            <div class="cost-section" *ngIf="calculatedCost > 0">
              <h3>Cost Breakdown</h3>
              <div class="cost-breakdown">
                <div class="cost-item">
                  <span>Base Rate:</span>
                  <span>₹50.00</span>
                </div>
                <div class="cost-item">
                  <span>Weight Charge ({{ bookingForm.get('parcelWeightInGram')?.value || 0 }}g):</span>
                  <span>₹{{ weightCharge | number:'1.2-2' }}</span>
                </div>
                <div class="cost-item">
                  <span>Delivery Charge ({{ getDeliveryTypeName() }}):</span>
                  <span>₹{{ deliveryCharge | number:'1.2-2' }}</span>
                </div>
                <div class="cost-item">
                  <span>Packing Charge ({{ getPackingTypeName() }}):</span>
                  <span>₹{{ packingCharge | number:'1.2-2' }}</span>
                </div>
                <div class="cost-item total">
                  <span>Subtotal:</span>
                  <span>₹{{ subtotal | number:'1.2-2' }}</span>
                </div>
                <div class="cost-item">
                  <span>Tax (5%):</span>
                  <span>₹{{ taxAmount | number:'1.2-2' }}</span>
                </div>
                <div class="cost-item final-total">
                  <span>Total Cost:</span>
                  <span>₹{{ calculatedCost | number:'1.2-2' }}</span>
                </div>
              </div>
            </div>

            <div class="form-actions">
              <button mat-raised-button color="primary" 
                      type="submit" 
                      [disabled]="bookingForm.invalid || isLoading">
                <mat-spinner diameter="20" *ngIf="isLoading"></mat-spinner>
                <span *ngIf="!isLoading">Create Booking</span>
              </button>
            </div>
          </form>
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
    animation: bookPageShift 12s ease infinite;
  }

  @keyframes bookPageShift {
    0% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
  }

  .booking-container {
    padding: 20px;
    max-width: 850px;
    margin: 60px auto;
    background: rgba(255, 255, 255, 0.95);
    border-radius: 16px;
    box-shadow: 0 8px 32px rgba(0,0,0,0.15);
    border: 1px solid rgba(0,0,0,0.05);
    animation: fadeInBooking 0.8s ease forwards;
  }

  @keyframes fadeInBooking {
    from { opacity: 0; transform: translateY(30px); }
    to { opacity: 1; transform: translateY(0); }
  }

  .booking-card {
    margin-bottom: 20px;
  }

  .user-info {
    background-color: #f0f8ff;
    padding: 20px;
    border-radius: 8px;
    margin-bottom: 30px;
    box-shadow: 0 2px 8px rgba(0,0,0,0.08);
  }

  .user-info h3 {
    margin: 0 0 15px 0;
    color: #2563eb;
  }

  .info-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 15px;
  }

  .info-item {
    padding: 10px;
    background-color: white;
    border-radius: 6px;
    border-left: 4px solid #4facfe;
    box-shadow: 0 1px 6px rgba(0,0,0,0.06);
  }

  .booking-form {
    margin-top: 20px;
  }

  .form-section {
    margin-bottom: 40px;
    padding: 20px;
    background-color: #f9fbff;
    border-radius: 10px;
    border-left: 4px solid #4facfe;
    box-shadow: 0 1px 6px rgba(0,0,0,0.05);
  }

  .form-section h3 {
    margin: 0 0 20px 0;
    color: #2563eb;
    font-size: 1.3em;
  }

  .form-row {
    display: flex;
    gap: 20px;
    margin-bottom: 20px;
  }

  .full-width {
    width: 100%;
  }

  .half-width {
    flex: 1;
  }

  .form-actions {
    display: flex;
    justify-content: center;
    margin-top: 30px;
    padding-top: 20px;
    border-top: 1px solid #e2e8f0;
  }

  /* Cost Calculation Styles */
  .cost-section {
    margin-bottom: 40px;
    padding: 20px;
    background-color: #e0f7fa;
    border-radius: 10px;
    border-left: 4px solid #00c6fb;
    box-shadow: 0 1px 6px rgba(0,0,0,0.05);
  }

  .cost-section h3 {
    margin: 0 0 20px 0;
    color: #00796b;
    font-size: 1.3em;
  }

  .cost-breakdown {
    background-color: white;
    padding: 20px;
    border-radius: 10px;
    box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  }

  .cost-item {
    display: flex;
    justify-content: space-between;
    padding: 8px 0;
    border-bottom: 1px solid #e0e0e0;
  }

  .cost-item:last-child {
    border-bottom: none;
  }

  .cost-item.total {
    font-weight: 600;
    color: #2563eb;
    border-top: 2px solid #2563eb;
    border-bottom: 2px solid #2563eb;
    padding: 12px 0;
    margin: 10px 0;
  }

  .cost-item.final-total {
    font-weight: 700;
    font-size: 1.2em;
    color: #2e7d32;
    border-top: 2px solid #4caf50;
    border-bottom: 2px solid #4caf50;
    padding: 15px 10px;
    margin: 15px 0;
    background-color: #f1f8e9;
    border-radius: 6px;
  }

  /* Material Field Customizations */
  mat-form-field {
    width: 100%;
  }

  .mat-form-field-appearance-outline .mat-form-field-outline {
    color: #2563eb;
  }

  .mat-form-field-appearance-outline.mat-focused .mat-form-field-outline-thick {
    color: #2563eb;
  }

  .mat-form-field-label {
    color: #6b7280;
  }

  .mat-form-field.mat-focused .mat-form-field-label {
    color: #2563eb;
  }

  @media (max-width: 768px) {
    .form-row {
      flex-direction: column;
    }

    .half-width {
      width: 100%;
    }
  }
`]

})
export class BookingComponent implements OnInit {
  bookingForm: FormGroup;
  isLoading = false;
  currentUser: any = null;
  calculatedCost = 0;
  weightCharge = 0;
  deliveryCharge = 0;
  packingCharge = 0;
  subtotal = 0;
  taxAmount = 0;

  constructor(
    private fb: FormBuilder,
    private bookingService: BookingService,
    private authService: AuthService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {
    this.bookingForm = this.fb.group({
      receiverName: ['', [Validators.required, Validators.minLength(2)]],
      receiverAddress: ['', [Validators.required, Validators.minLength(10)]],
      receiverPin: ['', [
        Validators.required, 
        Validators.pattern(/^[1-9]\d{5}$/),
        Validators.minLength(6),
        Validators.maxLength(6)
      ]],
      receiverMobile: ['', [
        Validators.required, 
        Validators.pattern(/^[6-9]\d{9}$/),
        Validators.minLength(10),
        Validators.maxLength(10)
      ]],
      pickupName: ['', Validators.required],
      pickupAddress: ['', Validators.required],
      parcelWeightInGram: ['', [
        Validators.required, 
        Validators.min(1), 
        Validators.max(50000)
      ]],
      parcelContentsDescription: ['', [
        Validators.required, 
        Validators.minLength(10), 
        Validators.maxLength(500)
      ]],
      parcelDeliveryType: ['STANDARD', Validators.required],
      parcelPackingPreference: ['BASIC', Validators.required],
      pickupDate: ['', [Validators.required, this.pastDateValidator()]],
      pickupTime: ['', Validators.required],
      dropoffDate: ['', [Validators.required, this.pastDateValidator()]],
      dropoffTime: ['', Validators.required],
      parcelPickupTime: [''],
      parcelDropoffTime: ['']
    });
  }

  ngOnInit() {
    this.currentUser = this.authService.getCurrentUserByRole('CUSTOMER');
    if (!this.currentUser) {
      this.router.navigate(['/login']);
      return;
    }
    
    this.calculateCost();
  }

  // Custom validator for past dates
  pastDateValidator() {
    return (control: any) => {
      if (!control.value) return null;
      
      const selectedDate = new Date(control.value);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      
      if (selectedDate < today) {
        return { invalidDate: true };
      }
      return null;
    };
  }

  // Custom validator for dropoff date after pickup date
  dropoffDateValidator() {
    return (control: any) => {
      if (!control.value) return null;
      
      const pickupDate = this.bookingForm?.get('pickupDate')?.value;
      if (!pickupDate) return null;
      
      const dropoffDate = new Date(control.value);
      const pickup = new Date(pickupDate);
      
      if (dropoffDate <= pickup) {
        return { invalidDate: true };
      }
      return null;
    };
  }

  onPickupDateChange() {
    // Update dropoff date validation when pickup date changes
    const dropoffDateControl = this.bookingForm.get('dropoffDate');
    if (dropoffDateControl) {
      dropoffDateControl.setValidators([Validators.required, this.pastDateValidator(), this.dropoffDateValidator()]);
      dropoffDateControl.updateValueAndValidity();
    }
    this.updatePickupDateTime();
  }

  onDropoffDateChange() {
    this.updateDropoffDateTime();
  }

  updatePickupDateTime() {
    const pickupDate = this.bookingForm.get('pickupDate')?.value;
    const pickupTime = this.bookingForm.get('pickupTime')?.value;
    
    if (pickupDate && pickupTime) {
      const dateTime = new Date(pickupDate);
      const [hours, minutes] = pickupTime.split(':');
      dateTime.setHours(parseInt(hours), parseInt(minutes), 0, 0);
      
      this.bookingForm.patchValue({
        parcelPickupTime: dateTime.toISOString()
      });
    }
  }

  updateDropoffDateTime() {
    const dropoffDate = this.bookingForm.get('dropoffDate')?.value;
    const dropoffTime = this.bookingForm.get('dropoffTime')?.value;
    
    if (dropoffDate && dropoffTime) {
      const dateTime = new Date(dropoffDate);
      const [hours, minutes] = dropoffTime.split(':');
      dateTime.setHours(parseInt(hours), parseInt(minutes), 0, 0);
      
      this.bookingForm.patchValue({
        parcelDropoffTime: dateTime.toISOString()
      });
    }
  }

  calculateCost() {
    const weight = this.bookingForm.get('parcelWeightInGram')?.value || 0;
    const deliveryType = this.bookingForm.get('parcelDeliveryType')?.value || 'STANDARD';
    const packingType = this.bookingForm.get('parcelPackingPreference')?.value || 'BASIC';

    // Base rate
    const baseRate = 50.0;

    // Weight charge (₹0.02 per gram)
    this.weightCharge = weight * 0.02;

    // Delivery charge
    switch (deliveryType) {
      case 'STANDARD':
        this.deliveryCharge = 30.0;
        break;
      case 'EXPRESS':
        this.deliveryCharge = 80.0;
        break;
      case 'SAME_DAY':
        this.deliveryCharge = 150.0;
        break;
      default:
        this.deliveryCharge = 30.0;
    }

    // Packing charge
    switch (packingType) {
      case 'BASIC':
        this.packingCharge = 10.0;
        break;
      case 'PREMIUM':
        this.packingCharge = 30.0;
        break;
      default:
        this.packingCharge = 10.0;
    }

    // Calculate subtotal
    this.subtotal = baseRate + this.weightCharge + this.deliveryCharge + this.packingCharge;

    // Calculate tax (5%)
    this.taxAmount = this.subtotal * 0.05;

    // Calculate total
    this.calculatedCost = this.subtotal + this.taxAmount;
  }

  getDeliveryTypeName(): string {
    const deliveryType = this.bookingForm.get('parcelDeliveryType')?.value;
    switch (deliveryType) {
      case 'STANDARD':
        return 'Standard';
      case 'EXPRESS':
        return 'Express';
      case 'SAME_DAY':
        return 'Same Day';
      default:
        return 'Standard';
    }
  }

  getPackingTypeName(): string {
    const packingType = this.bookingForm.get('parcelPackingPreference')?.value;
    switch (packingType) {
      case 'BASIC':
        return 'Basic';
      case 'PREMIUM':
        return 'Premium';
      default:
        return 'Basic';
    }
  }

  createBooking() {
    if (this.bookingForm.valid) {
      // Update datetime fields before submission
      this.updatePickupDateTime();
      this.updateDropoffDateTime();
      
      // Calculate cost before submission
      this.calculateCost();
      
      this.isLoading = true;
      const bookingRequest = this.bookingForm.value;

      this.bookingService.createBooking(bookingRequest).subscribe({
        next: (response) => {
          this.isLoading = false;
          if (response.success) {
            this.snackBar.open(response.message || 'Booking created successfully!', 'Close', { duration: 3000 });
            this.router.navigate(['/customer/payment'], {
              queryParams: { 
                bookingId: response.booking?.bookingId,
                amount: this.calculatedCost
              }
            });
          } else {
            this.snackBar.open(response.message || 'Booking creation failed', 'Close', { duration: 3000 });
          }
        },
        error: (error) => {
          this.isLoading = false;
          this.snackBar.open('Booking creation failed. Please try again.', 'Close', { duration: 3000 });
        }
      });
    }
  }
} 