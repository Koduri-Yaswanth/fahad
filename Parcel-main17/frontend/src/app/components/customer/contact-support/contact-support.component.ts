import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-contact-support',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatIconModule
  ],
  template: `
    <div class="contact-support-container">
      <mat-card class="contact-card">
        <mat-card-header>
          <mat-card-title>
            <mat-icon class="support-icon">support_agent</mat-icon>
            Contact Support
          </mat-card-title>
          <mat-card-subtitle>Get help and support for your courier services</mat-card-subtitle>
        </mat-card-header>

        <mat-card-content>
          <div class="support-info">
            <h3>How can we help you?</h3>
            <p>Our support team is available 24/7 to assist you with any questions or concerns about your courier services.</p>
            
            <div class="contact-methods">
              <div class="contact-method">
                <mat-icon>phone</mat-icon>
                <div>
                  <strong>Phone Support:</strong>
                  <p>+1 (555) 123-4567</p>
                </div>
              </div>
              
              <div class="contact-method">
                <mat-icon>email</mat-icon>
                <div>
                  <strong>Email Support:</strong>
                  <p>support&#64;courierservice.com</p>
                </div>
              </div>
              
              <div class="contact-method">
                <mat-icon>schedule</mat-icon>
                <div>
                  <strong>Support Hours:</strong>
                  <p>24/7 Available</p>
                </div>
              </div>
            </div>

            <div class="additional-info">
              <h4>Common Support Topics:</h4>
              <ul>
                <li>Booking assistance and modifications</li>
                <li>Package tracking and delivery status</li>
                <li>Payment and billing inquiries</li>
                <li>Technical support for the application</li>
                <li>General courier service information</li>
              </ul>
            </div>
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
    animation: supportPageShift 12s ease infinite;
  }

  @keyframes supportPageShift {
    0% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
  }

  .contact-support-container {
    padding: 20px;
    max-width: 800px;
    margin: 60px auto;
    background: rgba(255, 255, 255, 0.95);
    border-radius: 16px;
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.15);
    border: 1px solid rgba(0, 0, 0, 0.05);
    animation: fadeInSupport 0.8s ease forwards;
  }

  @keyframes fadeInSupport {
    from { opacity: 0; transform: translateY(30px); }
    to { opacity: 1; transform: translateY(0); }
  }

  .contact-card {
    margin-bottom: 20px;
  }

  .support-icon {
    margin-right: 10px;
    vertical-align: middle;
    font-size: 1.5rem;
    color: #2563eb;
  }

  .support-info {
    margin-bottom: 30px;
  }

  .support-info h3 {
    color: #2563eb;
    margin-bottom: 15px;
    font-size: 1.4em;
  }

  .support-info p {
    color: #374151;
    line-height: 1.6;
    margin-bottom: 20px;
    font-size: 1em;
  }

  .contact-methods {
    display: grid;
    gap: 15px;
    margin-bottom: 30px;
  }

  .contact-method {
    display: flex;
    align-items: flex-start;
    padding: 16px 20px;
    background-color: #f9fbff;
    border-radius: 10px;
    border-left: 4px solid #4facfe;
    box-shadow: 0 1px 6px rgba(0,0,0,0.05);
    transition: transform 0.3s ease;
  }

  .contact-method:hover {
    transform: translateY(-3px);
    box-shadow: 0 6px 12px rgba(0,0,0,0.1);
  }

  .contact-method mat-icon {
    margin-right: 15px;
    color: #2563eb;
    font-size: 24px;
  }

  .contact-method strong {
    display: block;
    color: #111827;
    font-weight: 600;
    margin-bottom: 5px;
  }

  .contact-method p {
    margin: 0;
    color: #4b5563;
    font-size: 0.95em;
  }

  .additional-info {
    margin-top: 30px;
    padding: 20px;
    background-color: #ecfdf5;
    border-radius: 10px;
    border-left: 4px solid #22c55e;
    box-shadow: 0 1px 6px rgba(0,0,0,0.05);
  }

  .additional-info h4 {
    color: #22c55e;
    margin-bottom: 15px;
    font-size: 1.2em;
  }

  .additional-info ul {
    margin: 0;
    padding-left: 20px;
  }

  .additional-info li {
    color: #4b5563;
    line-height: 1.7;
    margin-bottom: 8px;
    font-size: 0.95em;
  }

  @media (max-width: 768px) {
    .contact-method {
      flex-direction: column;
      align-items: flex-start;
    }

    .contact-method mat-icon {
      margin-bottom: 8px;
    }
  }
`]

})
export class ContactSupportComponent {
  constructor() {}
} 