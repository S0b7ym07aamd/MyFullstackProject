import { Component } from '@angular/core';

@Component({
  selector: 'app-cart',
  template: `
    <div style="padding: 40px; max-width: 1000px; margin: 0 auto; text-align: center;">
      <h2 style="font-size: 32px; font-weight: 800; color: #0f172a;">Shopping Cart</h2>
      <p style="color: #64748b; margin-top: 8px;">Review your items and proceed to checkout.</p>
    </div>
  `
})
export class CartComponent {}
