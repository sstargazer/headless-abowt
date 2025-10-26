import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="container mx-auto px-4 py-8">
      <h1 class="text-4xl font-bold mb-8">My Profile</h1>

      @if (authState().customer) {
        <div class="max-w-2xl bg-white rounded-lg shadow-md p-8">
          <div class="mb-6">
            <h2 class="text-2xl font-semibold mb-4">Account Information</h2>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label class="block text-gray-600 text-sm mb-1">Display Name</label>
                <p class="text-lg font-semibold">{{ authState().customer!.displayName }}</p>
              </div>
              
              @if (authState().customer!.firstName) {
                <div>
                  <label class="block text-gray-600 text-sm mb-1">First Name</label>
                  <p class="text-lg font-semibold">{{ authState().customer!.firstName }}</p>
                </div>
              }
              
              @if (authState().customer!.lastName) {
                <div>
                  <label class="block text-gray-600 text-sm mb-1">Last Name</label>
                  <p class="text-lg font-semibold">{{ authState().customer!.lastName }}</p>
                </div>
              }
              
              <div>
                <label class="block text-gray-600 text-sm mb-1">Email</label>
                <p class="text-lg font-semibold">{{ authState().customer!.email }}</p>
              </div>
              
              @if (authState().customer!.phone) {
                <div>
                  <label class="block text-gray-600 text-sm mb-1">Phone</label>
                  <p class="text-lg font-semibold">{{ authState().customer!.phone }}</p>
                </div>
              }
            </div>
          </div>
          
          <div class="border-t border-gray-200 pt-6">
            <button 
              (click)="logout()"
              class="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700 transition"
            >
              Logout
            </button>
          </div>
        </div>
      } @else {
        <div class="text-center py-12">
          <p class="text-gray-600">No customer information available</p>
        </div>
      }
    </div>
  `,
  styles: []
})
export class ProfileComponent {
  private authService = inject(AuthService);
  private router = inject(Router);

  authState = this.authService.getAuthState();

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
