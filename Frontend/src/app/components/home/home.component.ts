import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  template: `
    <div style="padding: 48px; text-align: center;">
      <h1 style="font-size: 42px; font-weight: 800; color: #0f172a;">Welcome to MyProject Store</h1>
      <p style="font-size: 18px; color: #64748b; margin-top: 12px;">Fullstack Angular 17 + Express Node.js Application</p>
      <div style="margin-top: 32px;">
        <a routerLink="/products" style="background: #f97316; color: white; padding: 14px 28px; border-radius: 8px; font-weight: 700; text-decoration: none;">Explore Products</a>
      </div>
    </div>
  `
})
export class HomeComponent {}
