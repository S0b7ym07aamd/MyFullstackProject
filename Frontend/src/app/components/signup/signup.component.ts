import { Component } from '@angular/core';

@Component({
  selector: 'app-signup',
  template: `
    <div style="padding: 60px 20px; max-width: 440px; margin: 0 auto; text-align: center;">
      <h2 style="font-size: 28px; font-weight: 800; color: #0f172a;">Create New Account</h2>
      <form style="display: flex; flex-direction: column; gap: 16px; margin-top: 24px;">
        <input type="text" placeholder="Full Name" style="padding: 14px; border: 1px solid #cbd5e1; border-radius: 8px; font-size: 15px;">
        <input type="email" placeholder="Email Address" style="padding: 14px; border: 1px solid #cbd5e1; border-radius: 8px; font-size: 15px;">
        <input type="password" placeholder="Password" style="padding: 14px; border: 1px solid #cbd5e1; border-radius: 8px; font-size: 15px;">
        <button type="submit" style="background: #f97316; color: white; border: none; padding: 14px; border-radius: 8px; font-weight: 700; font-size: 16px; cursor: pointer;">Register Account</button>
      </form>
    </div>
  `
})
export class SignupComponent {}
