import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar } from '@angular/material/snack-bar';
import { PreviousBookingsService } from '../../../services/previous-bookings.service';
import { BookingPage, Booking } from '../../../models/booking.model';

@Component({
  selector: 'app-previous-bookings',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatTableModule,
    MatPaginatorModule,
    MatButtonModule
  ],
  template: `
    <div class="bookings-container">
      <mat-card class="bookings-card">
        <mat-card-header>
          <mat-card-title>Previous Bookings</mat-card-title>
          <mat-card-subtitle>View your booking history</mat-card-subtitle>
        </mat-card-header>

        <mat-card-content>
          <!-- Bookings Table -->
          <div class="table-container">
            <table mat-table [dataSource]="bookings" class="bookings-table">
              <ng-container matColumnDef="bookingId">
                <th mat-header-cell *matHeaderCellDef>Booking ID</th>
                <td mat-cell *matCellDef="let booking">{{ booking.bookingId }}</td>
              </ng-container>

              <ng-container matColumnDef="bookingDate">
                <th mat-header-cell *matHeaderCellDef>Booking Date</th>
                <td mat-cell *matCellDef="let booking">{{ booking.createdAt | date:'medium' }}</td>
              </ng-container>

              <ng-container matColumnDef="receiverName">
                <th mat-header-cell *matHeaderCellDef>Receiver Name</th>
                <td mat-cell *matCellDef="let booking">{{ booking.receiverName }}</td>
              </ng-container>

              <ng-container matColumnDef="deliveryAddress">
                <th mat-header-cell *matHeaderCellDef>Delivery Address</th>
                <td mat-cell *matCellDef="let booking">{{ booking.receiverAddress }}</td>
              </ng-container>

              <ng-container matColumnDef="amount">
                <th mat-header-cell *matHeaderCellDef>Amount</th>
                <td mat-cell *matCellDef="let booking">₹{{ booking.parcelServiceCost | number:'1.2-2' }}</td>
              </ng-container>

              <ng-container matColumnDef="status">
                <th mat-header-cell *matHeaderCellDef>Status</th>
                <td mat-cell *matCellDef="let booking">
                  <span class="status-badge" [class]="'status-' + booking.parcelStatus.toLowerCase()">
                    {{ booking.parcelStatus }}
                  </span>
                </td>
              </ng-container>

              <ng-container matColumnDef="actions">
                <th mat-header-cell *matHeaderCellDef>Actions</th>
                <td mat-cell *matCellDef="let booking">
                  <button mat-button color="primary" (click)="trackBooking(booking.bookingId)">
                    Track
                  </button>
                  <button mat-button color="warn" 
                          *ngIf="booking.parcelStatus === 'BOOKED'"
                          (click)="cancelBooking(booking.bookingId)">
                    Cancel
                  </button>
                </td>
              </ng-container>

              <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
              <tr mat-row *matRowDef="let row; columns: displayedColumns;"></tr>
            </table>

            <mat-paginator 
              [length]="totalElements"
              [pageSize]="pageSize"
              [pageIndex]="currentPage"
              [pageSizeOptions]="[5, 10, 25, 50]"
              (page)="onPageChange($event)">
            </mat-paginator>
          </div>

          <!-- Export Options -->
          <div class="export-section" *ngIf="totalElements > 10">
            <button mat-stroked-button (click)="exportBookings('xls')">
              Export to Excel
            </button>
            <button mat-stroked-button (click)="exportBookings('pdf')">
              Export to PDF
            </button>
          </div>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`
  /* Animated Blue Background */
  :host {
    display: block;
    min-height: 100vh;
    background: linear-gradient(-45deg, #4facfe, #00c6fb, #2563eb, #1e40af);
    background-size: 400% 400%;
    animation: gradientSlide 12s ease infinite;
  }

  @keyframes gradientSlide {
    0% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
  }

  .bookings-container {
    padding: 20px;
    max-width: 1200px;
    margin: 60px auto;
    background: rgba(255, 255, 255, 0.95);
    border-radius: 16px;
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.15);
    animation: fadeIn 0.8s ease-in-out;
  }

  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }

  .bookings-card {
    margin-bottom: 20px;
  }

  .table-container {
    margin-top: 20px;
    overflow-x: auto;
  }

  .bookings-table {
    width: 100%;
    border-collapse: collapse;
    background-color: white;
    border-radius: 8px;
    overflow: hidden;
    box-shadow: 0 2px 10px rgba(0,0,0,0.05);
  }

  .bookings-table th, .bookings-table td {
    padding: 12px 16px;
    text-align: left;
    border-bottom: 1px solid #e0e0e0;
    color: #333;
    font-size: 0.95rem;
  }

  .bookings-table th {
    background-color: #f3f4f6;
    color: #1e3a8a;
    font-weight: 600;
  }

  .status-badge {
    display: inline-block;
    padding: 4px 10px;
    border-radius: 12px;
    font-size: 0.75rem;
    font-weight: 600;
    text-transform: capitalize;
  }

  .status-new {
    background-color: #e3f2fd;
    color: #1976d2;
  }

  .status-booked {
    background-color: #e8f5e8;
    color: #2e7d32;
  }

  .status-in_transit {
    background-color: #fff3e0;
    color: #f57c00;
  }

  .status-delivered {
    background-color: #d0f0da;
    color: #1b5e20;
  }

  .status-cancelled {
    background-color: #ffebee;
    color: #c62828;
  }

  .export-section {
    margin-top: 20px;
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    justify-content: flex-end;
  }

  .export-section button {
    background-color: #2563eb;
    color: white;
    border: none;
    border-radius: 6px;
    padding: 10px 16px;
    font-weight: 500;
    cursor: pointer;
    transition: background-color 0.3s ease;
  }

  .export-section button:hover {
    background-color: #1e40af;
  }

  @media (max-width: 768px) {
    .export-section {
      justify-content: center;
    }

    .bookings-table th, .bookings-table td {
      padding: 10px;
      font-size: 0.85rem;
    }
  }
`]

})
export class PreviousBookingsComponent implements OnInit {
  bookings: Booking[] = [];
  displayedColumns: string[] = ['bookingId', 'bookingDate', 'receiverName', 'deliveryAddress', 'amount', 'status', 'actions'];
  currentPage = 0;
  pageSize = 10;
  totalElements = 0;
  totalPages = 0;

  constructor(
    private previousBookingsService: PreviousBookingsService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit() {
    this.loadBookings();
  }

  loadBookings() {
    this.previousBookingsService.getCustomerBookings(
      this.currentPage, 
      this.pageSize
    ).subscribe({
      next: (response: BookingPage) => {
        this.bookings = response.content;
        this.totalElements = response.totalElements;
        this.totalPages = response.totalPages;
        this.currentPage = response.currentPage;
        console.log('Loaded bookings:', this.bookings);
      },
      error: (error: any) => {
        console.error('Error loading bookings:', error);
        this.snackBar.open('Failed to load bookings', 'Close', { duration: 3000 });
      }
    });
  }

  onPageChange(event: PageEvent) {
    this.currentPage = event.pageIndex;
    this.pageSize = event.pageSize;
    this.loadBookings();
  }

  trackBooking(bookingId: string) {
    this.router.navigate(['/customer/tracking'], { queryParams: { bookingId } });
  }

  cancelBooking(bookingId: string) {
    // Implementation for cancel booking
    console.log('Cancelling booking:', bookingId);
  }

  exportBookings(format: string) {
    this.previousBookingsService.exportBookings(format).subscribe({
      next: (data: ArrayBuffer) => {
        const blob = new Blob([data], { type: 'application/octet-stream' });
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `bookings.${format}`;
        link.click();
        window.URL.revokeObjectURL(url);
      },
      error: (error: any) => {
        console.error('Export error:', error);
        this.snackBar.open('Failed to export bookings', 'Close', { duration: 3000 });
      }
    });
  }
} 