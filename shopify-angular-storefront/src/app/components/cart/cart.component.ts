import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="container mx-auto px-4 py-8">
      <h1 class="text-4xl font-bold mb-8">Shopping Cart</h1>

      @if (cart()) {
        @if (cart()!.lines.edges.length === 0) {
          <div class="text-center py-12">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-24 w-24 mx-auto text-gray-400 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            <p class="text-gray-600 text-lg mb-4">Your cart is empty</p>
            <a routerLink="/products" class="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition">
              Continue Shopping
            </a>
          </div>
        } @else {
          <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div class="lg:col-span-2">
              @for (line of cart()!.lines.edges; track line.node.id) {
                <div class="bg-white rounded-lg shadow-md p-6 mb-4 flex items-center">
                  @if (line.node.merchandise.product.featuredImage) {
                    <img 
                      [src]="line.node.merchandise.product.featuredImage.url" 
                      [alt]="line.node.merchandise.product.featuredImage.altText || line.node.merchandise.product.title"
                      class="w-24 h-24 object-cover rounded mr-6"
                    />
                  } @else {
                    <div class="w-24 h-24 bg-gray-200 rounded mr-6 flex items-center justify-center">
                      <span class="text-gray-400 text-xs">No image</span>
                    </div>
                  }
                  
                  <div class="flex-grow">
                    <h3 class="font-semibold text-lg mb-1">{{ line.node.merchandise.product.title }}</h3>
                    <p class="text-gray-600 text-sm mb-2">{{ line.node.merchandise.title }}</p>
                    <p class="text-blue-600 font-bold">
                      {{ line.node.merchandise.price.amount | currency:line.node.merchandise.price.currencyCode }}
                    </p>
                  </div>
                  
                  <div class="flex items-center space-x-4">
                    <div class="flex items-center border border-gray-300 rounded">
                      <button 
                        (click)="updateQuantity(line.node.id, line.node.quantity - 1)"
                        class="px-3 py-1 hover:bg-gray-100"
                        [disabled]="line.node.quantity <= 1"
                      >-</button>
                      <span class="px-4 py-1 border-l border-r border-gray-300">{{ line.node.quantity }}</span>
                      <button 
                        (click)="updateQuantity(line.node.id, line.node.quantity + 1)"
                        class="px-3 py-1 hover:bg-gray-100"
                      >+</button>
                    </div>
                    
                    <button 
                      (click)="removeItem(line.node.id)"
                      class="text-red-600 hover:text-red-800"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                </div>
              }
            </div>
            
            <div class="lg:col-span-1">
              <div class="bg-white rounded-lg shadow-md p-6 sticky top-4">
                <h2 class="text-2xl font-bold mb-4">Order Summary</h2>
                
                <div class="border-t border-b border-gray-200 py-4 mb-4">
                  <div class="flex justify-between mb-2">
                    <span class="text-gray-600">Subtotal</span>
                    <span class="font-semibold">
                      {{ cart()!.cost.subtotalAmount.amount | currency:cart()!.cost.subtotalAmount.currencyCode }}
                    </span>
                  </div>
                  <div class="flex justify-between">
                    <span class="text-gray-600">Total</span>
                    <span class="font-bold text-xl">
                      {{ cart()!.cost.totalAmount.amount | currency:cart()!.cost.totalAmount.currencyCode }}
                    </span>
                  </div>
                </div>
                
                <button 
                  (click)="checkout()"
                  class="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 transition font-semibold"
                >
                  Proceed to Checkout
                </button>
                
                <a 
                  routerLink="/products"
                  class="block text-center text-blue-600 hover:underline mt-4"
                >
                  Continue Shopping
                </a>
              </div>
            </div>
          </div>
        }
      } @else {
        <div class="text-center py-12">
          <p class="text-gray-600">Loading cart...</p>
        </div>
      }
    </div>
  `,
  styles: []
})
export class CartComponent {
  private cartService = inject(CartService);

  cart = this.cartService.getCart();

  updateQuantity(lineId: string, quantity: number): void {
    if (quantity < 1) return;
    this.cartService.updateCartLine(lineId, quantity).subscribe();
  }

  removeItem(lineId: string): void {
    this.cartService.removeFromCart(lineId).subscribe();
  }

  checkout(): void {
    this.cartService.checkout();
  }
}
