import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductsService } from '../../services/products.service';
import { CartService } from '../../services/cart.service';
import { ShopifyProduct } from '../../models/shopify.interfaces';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="container mx-auto px-4 py-8">
      <h1 class="text-4xl font-bold mb-8">Products</h1>

      @if (loading()) {
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          @for (item of [1,2,3,4,5,6,7,8]; track item) {
            <div class="bg-white rounded-lg shadow-md p-4 animate-pulse">
              <div class="bg-gray-300 h-64 rounded mb-4"></div>
              <div class="h-4 bg-gray-300 rounded mb-2"></div>
              <div class="h-4 bg-gray-300 rounded w-2/3 mb-4"></div>
              <div class="h-10 bg-gray-300 rounded"></div>
            </div>
          }
        </div>
      } @else if (products().length === 0) {
        <div class="text-center py-12">
          <p class="text-gray-600 text-lg">No products available at the moment.</p>
        </div>
      } @else {
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          @for (product of products(); track product.id) {
            <div class="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition">
              @if (product.featuredImage) {
                <img 
                  [src]="product.featuredImage.url" 
                  [alt]="product.featuredImage.altText || product.title"
                  class="w-full h-64 object-cover"
                />
              } @else {
                <div class="w-full h-64 bg-gray-200 flex items-center justify-center">
                  <span class="text-gray-400">No image</span>
                </div>
              }
              
              <div class="p-4">
                <h3 class="font-semibold text-lg mb-2 line-clamp-2">{{ product.title }}</h3>
                
                @if (product.description) {
                  <p class="text-gray-600 text-sm mb-4 line-clamp-2">{{ product.description }}</p>
                }
                
                @if (product.variants.edges.length > 0) {
                  <div class="flex justify-between items-center mb-4">
                    <span class="text-xl font-bold text-blue-600">
                      {{ product.variants.edges[0].node.price.amount | currency:product.variants.edges[0].node.price.currencyCode }}
                    </span>
                  </div>
                  
                  <button 
                    (click)="addToCart(product)"
                    [disabled]="addingToCart === product.id"
                    class="w-full bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 disabled:bg-gray-400 transition"
                  >
                    @if (addingToCart === product.id) {
                      <span>Adding...</span>
                    } @else {
                      <span>Add to Cart</span>
                    }
                  </button>
                }
              </div>
            </div>
          }
        </div>
      }

      @if (addToCartSuccess) {
        <div class="fixed bottom-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg">
          Product added to cart!
        </div>
      }
    </div>
  `,
  styles: [`
    .line-clamp-2 {
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }
  `]
})
export class ProductsComponent implements OnInit {
  private productsService = inject(ProductsService);
  private cartService = inject(CartService);

  products = this.productsService.getProductsSignal();
  loading = this.productsService.isLoading();
  addingToCart: string | null = null;
  addToCartSuccess = false;

  ngOnInit(): void {
    this.productsService.getProducts().subscribe();
  }

  addToCart(product: ShopifyProduct): void {
    if (product.variants.edges.length === 0) return;

    const variantId = product.variants.edges[0].node.id;
    this.addingToCart = product.id;

    this.cartService.addToCart(variantId, 1).subscribe({
      next: (cart) => {
        this.addingToCart = null;
        if (cart) {
          this.addToCartSuccess = true;
          setTimeout(() => {
            this.addToCartSuccess = false;
          }, 2000);
        }
      },
      error: (error) => {
        console.error('Error adding to cart:', error);
        this.addingToCart = null;
      }
    });
  }
}
