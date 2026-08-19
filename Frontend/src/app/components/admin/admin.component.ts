import { Component } from '@angular/core';

@Component({
  selector: 'app-admin',
  template: `
    <div style="padding: 40px; max-width: 1200px; margin: 0 auto;">
      <h2 style="font-size: 32px; font-weight: 800; color: #0f172a;">Admin Control Panel</h2>
      <p style="color: #64748b; margin-top: 8px;">Manage catalog products, orders, and system settings.</p>
    </div>
  `
})
export class AdminComponent {}
