import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductService, Product } from '../../services/product.service';

@Component({
  selector: 'app-product-details',
  template: `
    <div style="padding: 40px; max-width: 1000px; margin: 0 auto;" *ngIf="product">
      <span style="font-size: 13px; font-weight: 800; color: #f97316; text-transform: uppercase;">{{ product.category }}</span>
      <h1 style="font-size: 36px; font-weight: 800; color: #0f172a; margin-top: 8px;">{{ product.name }}</h1>
      <p style="font-size: 18px; color: #64748b; line-height: 1.6;">{{ product.description }}</p>
      <div style="font-size: 28px; font-weight: 800; color: #0f172a; margin-top: 24px;">EGP {{ product.price }}</div>
    </div>
  `
})
export class ProductDetailsComponent implements OnInit {
  product: Product | null = null;

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    this.productService.getProductById(id).subscribe({
      next: (res) => {
        this.product = res.data || null;
      }
    });
  }
}
