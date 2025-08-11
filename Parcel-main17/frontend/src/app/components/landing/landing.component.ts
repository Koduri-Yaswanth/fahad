import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatToolbarModule } from '@angular/material/toolbar';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatToolbarModule
  ],
  template: `
    <!-- Navigation Toolbar -->
    <mat-toolbar class="navbar">
      <div class="navbar-brand">
        <mat-icon class="brand-icon">local_shipping</mat-icon>
        <span class="brand-text">Courier Service</span>
      </div>
      
      <span class="spacer"></span>
      
      <div class="navbar-links">
        <button mat-button (click)="scrollToFeatures()">Features</button>
        <button mat-button (click)="scrollToServices()">Services</button>
        <button mat-button (click)="scrollToContact()">Contact</button>
        <button mat-button (click)="navigateToLogin()" class="login-btn">Login</button>
        <button mat-raised-button color="accent" (click)="navigateToRegister()" class="register-btn">Register</button>
      </div>
    </mat-toolbar>

    <div class="landing-container">
      <!-- Hero Section -->
      <div class="hero-section">
        <div class="hero-content">
          <div class="hero-text">
            <h1>Fast & Reliable<br>Courier Services</h1>
            <p>Experience seamless parcel delivery with our state-of-the-art courier management system. 
               Track your packages in real-time and enjoy hassle-free shipping.</p>
            <div class="hero-buttons">
              <button mat-raised-button color="primary" size="large" (click)="navigateToRegister()">
                Get Started
              </button>
              <button mat-stroked-button color="primary" size="large" (click)="scrollToFeatures()">
                Learn More
              </button>
            </div>
          </div>
          <div class="hero-image">
            <mat-icon class="hero-icon">local_shipping</mat-icon>
          </div>
        </div>
      </div>

      <!-- Features Section -->
      <div class="features-section" id="features">
        <h2>Why Choose Our Courier Service?</h2>
        <div class="features-grid">
          <mat-card class="feature-card">
            <mat-card-content>
              <mat-icon class="feature-icon">track_changes</mat-icon>
              <h3>Real-time Tracking</h3>
              <p>Track your parcels in real-time with our advanced tracking system.</p>
            </mat-card-content>
          </mat-card>

          <mat-card class="feature-card">
            <mat-card-content>
              <mat-icon class="feature-icon">security</mat-icon>
              <h3>Secure Delivery</h3>
              <p>Your packages are handled with utmost care and security.</p>
            </mat-card-content>
          </mat-card>

          <mat-card class="feature-card">
            <mat-card-content>
              <mat-icon class="feature-icon">schedule</mat-icon>
              <h3>Flexible Scheduling</h3>
              <p>Choose your preferred pickup and delivery times.</p>
            </mat-card-content>
          </mat-card>

          <mat-card class="feature-card">
            <mat-card-content>
              <mat-icon class="feature-icon">support_agent</mat-icon>
              <h3>24/7 Support</h3>
              <p>Our customer support team is available 24/7.</p>
            </mat-card-content>
          </mat-card>

          <mat-card class="feature-card">
            <mat-card-content>
              <mat-icon class="feature-icon">payments</mat-icon>
              <h3>Easy Payments</h3>
              <p>Multiple payment options available for your convenience.</p>
            </mat-card-content>
          </mat-card>

          <mat-card class="feature-card">
            <mat-card-content>
              <mat-icon class="feature-icon">speed</mat-icon>
              <h3>Fast Delivery</h3>
              <p>Express delivery options for quick package delivery.</p>
            </mat-card-content>
          </mat-card>
        </div>
      </div>

      <!-- Services Section -->
      <div class="services-section" id="services">
        <h2>Our Services</h2>
        <div class="services-grid">
          <mat-card class="service-card">
            <mat-card-header>
              <mat-card-title>Standard Delivery</mat-card-title>
              <mat-card-subtitle>3-5 Business Days</mat-card-subtitle>
            </mat-card-header>
            <mat-card-content>
              <p>Reliable standard delivery service for your regular shipping needs.</p>
              <ul>
                <li>Package tracking</li>
                <li>Delivery confirmation</li>
                <li>Customer support</li>
              </ul>
            </mat-card-content>
          </mat-card>

          <mat-card class="service-card">
            <mat-card-header>
              <mat-card-title>Express Delivery</mat-card-title>
              <mat-card-subtitle>1-2 Business Days</mat-card-subtitle>
            </mat-card-header>
            <mat-card-content>
              <p>Fast express delivery for urgent shipments.</p>
              <ul>
                <li>Priority handling</li>
                <li>Real-time tracking</li>
                <li>Guaranteed delivery</li>
              </ul>
            </mat-card-content>
          </mat-card>

          <mat-card class="service-card">
            <mat-card-header>
              <mat-card-title>Same Day Delivery</mat-card-title>
              <mat-card-subtitle>Same Day</mat-card-subtitle>
            </mat-card-header>
            <mat-card-content>
              <p>Ultra-fast same day delivery for critical shipments.</p>
              <ul>
                <li>Premium service</li>
                <li>Dedicated courier</li>
                <li>Live tracking</li>
              </ul>
            </mat-card-content>
          </mat-card>
        </div>
      </div>

      <!-- Contact Section -->
      <div class="contact-section" id="contact">
        <h2>Contact Us</h2>
        <div class="contact-info">
          <div class="contact-item">
            <mat-icon>phone</mat-icon>
            <div>
              <h4>Phone</h4>
              <p>+91 98765 43210</p>
            </div>
          </div>
          <div class="contact-item">
            <mat-icon>email</mat-icon>
            <div>
              <h4>Email</h4>
              <p>{{ supportEmail }}</p>
            </div>
          </div>
          <div class="contact-item">
            <mat-icon>location_on</mat-icon>
            <div>
              <h4>Address</h4>
              <p>123 Courier Street, Delivery City, DC 12345</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Footer -->
      <div class="footer">
        <div class="footer-content">
          <div class="footer-section">
            <h3>Quick Links</h3>
            <ul>
              <li><a (click)="navigateToLogin()">Login</a></li>
              <li><a (click)="navigateToRegister()">Register</a></li>
              <li><a (click)="scrollToFeatures()">Services</a></li>
            </ul>
          </div>
          <div class="footer-section">
            <h3>Services</h3>
            <ul>
              <li>Standard Delivery</li>
              <li>Express Delivery</li>
              <li>Same Day Delivery</li>
            </ul>
          </div>
          <div class="footer-section">
            <h3>Contact</h3>
            <ul>
              <li>Phone: +91 98765 43210</li>
              <li>Email: {{ supportEmail }}</li>
              <li>Address: 123 Courier Street</li>
            </ul>
          </div>
        </div>
        <div class="footer-bottom">
          <p>&copy; 2024 Courier Service Management System. All rights reserved.</p>
        </div>
      </div>
    </div>
  `,
  styles: [`
  /* Navigation Toolbar */
  .navbar {
    background: rgba(15, 30, 60, 0.85);
    backdrop-filter: blur(15px);
    border-bottom: 1px solid rgba(255,255,255,0.15);
    position: fixed;
    top: 0; left: 0; right: 0;
    z-index: 1000;
    padding: 0 30px;
    height: 70px;
    display: flex;
    align-items: center;
    box-shadow: 0 10px 30px rgba(0,0,0,0.25);
  }

  .navbar-brand {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .brand-icon {
    font-size: 2em;
    background: linear-gradient(135deg, #4facfe, #00f2fe);
    -webkit-background-clip: text;
    color: transparent;
    animation: iconPulse 3s infinite ease-in-out;
  }

  @keyframes iconPulse {
    0%,100% { transform: scale(1); }
    50% { transform: scale(1.08); }
  }

  .brand-text {
    font-size: 1.5em;
    font-weight: 800;
    letter-spacing: 1px;
    color: #ffffff;
  }

  .spacer { flex: 1; }

  .navbar-links {
    display: flex;
    gap: 12px;
  }

  .navbar-links button {
    border: none;
    padding: 8px 18px;
    font-size: 0.95em;
    border-radius: 50px;
    transition: all 0.3s ease;
  }

  .login-btn {
    background: transparent;
    color: #ffffff;
    border: 1px solid #4facfe;
  }
  .login-btn:hover {
    background: rgba(79,172,254,0.15);
  }

  .register-btn {
    background: linear-gradient(135deg, #4facfe, #00f2fe);
    color: white;
    box-shadow: 0 5px 20px rgba(0,242,254,0.3);
  }
  .register-btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(0,242,254,0.4);
  }

  /* Main Container */
  .landing-container {
    margin-top: 70px;
  }

  /* Hero Section */
  .hero-section {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 80px 20px;
    background: linear-gradient(-45deg, #4facfe, #00f2fe, #1d4ed8, #2563eb);
    background-size: 400% 400%;
    animation: gradientShift 12s ease infinite;
    color: #ffffff;
    min-height: 70vh;
    border-bottom-left-radius: 50px;
    border-bottom-right-radius: 50px;
  }

  @keyframes gradientShift {
    0% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
  }

  .hero-content {
    display: flex;
    align-items: center;
    justify-content: space-between;
    max-width: 1100px;
    width: 100%;
    gap: 60px;
  }

  .hero-text h1 {
    font-size: 3.2em;
    font-weight: 900;
    line-height: 1.1;
    color: #ffffff;
  }

  .hero-text p {
    font-size: 1.2em;
    opacity: 0.95;
    margin-top: 15px;
    color: #e0f2ff;
  }

  .hero-buttons {
    display: flex;
    gap: 20px;
    margin-top: 25px;
  }

  .hero-buttons button {
    padding: 12px 30px;
    border-radius: 50px;
    font-weight: 600;
    background: white;
    color: #2563eb;
    border: none;
    box-shadow: 0 5px 20px rgba(0,0,0,0.15);
    transition: all 0.3s ease;
  }
  .hero-buttons button:hover {
    transform: translateY(-3px);
    background: #f0f9ff;
  }

  /* Features Section */
  .features-section {
    padding: 70px 20px;
    background: #f9fbff;
  }

  .feature-card {
    background: white;
    border-radius: 20px;
    padding: 30px;
    box-shadow: 6px 6px 12px #d1d1d1, -6px -6px 12px #ffffff;
    transition: transform 0.3s ease;
  }
  .feature-card:hover {
    transform: translateY(-8px);
  }
  .feature-icon {
    color: #2563eb;
  }

  /* Services Section */
  .services-section {
    padding: 70px 20px;
    background: #eff6ff;
  }

  .service-card {
    background: #fff;
    border-radius: 20px;
    padding: 30px;
    box-shadow: 6px 6px 12px #d1d1d1, -6px -6px 12px #ffffff;
    transition: transform 0.3s ease;
  }
  .service-card:hover {
    transform: translateY(-8px);
  }
  .service-card h3 {
    color: #1d4ed8;
  }
  .service-card li:before {
    color: #22c55e;
  }

  /* Contact Section */
  .contact-section {
    padding: 70px 20px;
    background: #f0f9ff;
  }
  .contact-item {
    background: white;
    border-radius: 20px;
    padding: 20px;
    box-shadow: 6px 6px 12px #d1d1d1, -6px -6px 12px #ffffff;
    transition: all 0.3s ease;
  }
  .contact-item:hover {
    transform: translateY(-5px);
  }
  .contact-item h4 {
    color: #2563eb;
  }

  /* Footer */
  .footer {
    background: #1e293b;
    padding: 40px 20px;
    color: white;
    text-align: center;
  }
  .footer-section h3 {
    color: #4facfe;
  }
  .footer-section a:hover {
    color: #00f2fe;
  }
`]



})
export class LandingComponent {
  supportEmail = 'support@courierservice.com';

  constructor(private router: Router) {}

  navigateToLogin() {
    this.router.navigate(['/login']);
  }

  navigateToRegister() {
    this.router.navigate(['/register']);
  }

  scrollToFeatures() {
    document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' });
  }

  scrollToServices() {
    document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
  }

  scrollToContact() {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  }
} 