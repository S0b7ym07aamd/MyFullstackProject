import { Component, OnInit } from '@angular/core';
import { ProductService, Product } from '../../services/product.service';

@Component({
  selector: 'app-products',
  template: `
    <div style="padding: 40px; max-width: 1200px; margin: 0 auto;">
      <h2 style="font-size: 28px; font-weight: 800;">Product Catalog</h2>
      
      <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 24px; margin-top: 24px;">
        <div *ngFor="let product of products" style="background: white; border: 1px solid #e2e8f0; border-radius: 12px; padding: 20px; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05);">
          <span style="font-size: 12px; font-weight: 800; color: #f97316; text-transform: uppercase;">{{ product.category }}</span>
          <h3 style="margin: 8px 0; font-size: 18px; font-weight: 700;">{{ product.name }}</h3>
          <p style="color: #64748b; font-size: 14px;">{{ product.description }}</p>
          <div style="font-size: 20px; font-weight: 800; color: #0f172a; margin-top: 16px;">EGP {{ product.price }}</div>
        </div>
      </div>
    </div>
  `
})
export class ProductsComponent implements OnInit {
  products: Product[] = [];

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.productService.getAllProducts().subscribe({
      next: (res) => {
        this.products = res.data || [];
      }
    });
  }
}
