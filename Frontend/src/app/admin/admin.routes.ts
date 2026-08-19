import { Routes } from '@angular/router';
import { ProductsComponent } from '../components/products/products.component';

export const ADMIN_ROUTES: Routes = [
  {
    path: '',
    children: [
      { path: '', redirectTo: 'products', pathMatch: 'full' },
      { path: 'products', component: ProductsComponent },
    ],
  },
];
