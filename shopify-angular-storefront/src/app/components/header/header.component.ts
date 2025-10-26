import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  template: `
    <header class="bg-gray-800 text-white shadow-md">
      <div class="container mx-auto px-4 py-4">
        <div class="flex justify-between items-center">
          <div class="flex items-center space-x-8">
            <h1 class="text-2xl font-bold">
              <a routerLink="/" class="hover:text-gray-300">Shopify Store</a>
            </h1>
            <nav class="hidden md:flex space-x-6">
              <a routerLink="/products" routerLinkActive="text-blue-400" class="hover:text-gray-300">Products</a>
              @if (authState().isAuthenticated) {
                <a routerLink="/profile" routerLinkActive="text-blue-400" class="hover:text-gray-300">Profile</a>
              }
            </nav>
          </div>
          
          <div class="flex items-center space-x-4">
            @if (authState().isAuthenticated) {
              <span class="text-sm">Hello, {{ authState().customer?.firstName || 'Customer' }}!</span>
              <button (click)="logout()" class="text-sm hover:text-gray-300">Logout</button>
            } @else {
              <a routerLink="/login" routerLinkActive="text-blue-400" class="hover:text-gray-300">Login</a>
              <a routerLink="/register" routerLinkActive="text-blue-400" class="hover:text-gray-300">Register</a>
            }
            
            <a routerLink="/cart" class="relative hover:text-gray-300">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              @if (cartCount() > 0) {
                <span class="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {{ cartCount() }}
                </span>
              }
            </a>
          </div>
        </div>
      </div>
    </header>
  `,
  styles: []
})
export class HeaderComponent {
  private cartService = inject(CartService);
  private authService = inject(AuthService);

  cartCount = this.cartService.getCartCount();
  authState = this.authService.getAuthState();

  logout(): void {
    this.authService.logout();
  }
}
