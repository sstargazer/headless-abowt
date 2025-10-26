import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map, catchError, of, tap } from 'rxjs';
import { SHOPIFY_API_ENDPOINT } from '../config/shopify.config';
import { ProductsResponse, ShopifyProduct } from '../models/shopify.interfaces';

@Injectable({
  providedIn: 'root'
})
export class ProductsService {
  private products = signal<ShopifyProduct[]>([]);
  private loading = signal<boolean>(false);

  constructor(private http: HttpClient) {}

  getProducts(): Observable<ShopifyProduct[]> {
    this.loading.set(true);
    
    const query = `
      query getProducts {
        products(first: 20) {
          edges {
            node {
              id
              title
              description
              featuredImage {
                url
                altText
              }
              variants(first: 1) {
                edges {
                  node {
                    id
                    price {
                      amount
                      currencyCode
                    }
                  }
                }
              }
            }
          }
        }
      }
    `;

    return this.http.post<ProductsResponse>(SHOPIFY_API_ENDPOINT, { query }).pipe(
      map(response => {
        const products = response.data.products.edges.map(edge => edge.node);
        this.products.set(products);
        this.loading.set(false);
        return products;
      }),
      catchError(error => {
        console.error('Error fetching products:', error);
        this.loading.set(false);
        return of([]);
      })
    );
  }

  getProductsSignal() {
    return this.products.asReadonly();
  }

  isLoading() {
    return this.loading.asReadonly();
  }
}
