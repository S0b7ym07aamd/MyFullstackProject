import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Environment } from '../../environments/environment';

export interface Product {
  _id?: string;
  name: string;
  price: number;
  description?: string;
  category?: string;
  image?: string;
  stock?: number;
}

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private baseUrl = Environment.BASE_URL + '/product';

  constructor(private _http: HttpClient) {}

  getAllProducts(): Observable<any> {
    return this._http.get<any>(this.baseUrl);
  }

  getProductById(id: string | null): Observable<any> {
    return this._http.get<any>(`${this.baseUrl}/${id}`);
  }

  createProduct(product: Product): Observable<any> {
    return this._http.post<any>(this.baseUrl, product);
  }

  updateProduct(id: string, product: Product): Observable<any> {
    return this._http.put<any>(`${this.baseUrl}/${id}`, product);
  }

  deleteProduct(id: string): Observable<any> {
    return this._http.delete<any>(`${this.baseUrl}/${id}`);
  }
}
