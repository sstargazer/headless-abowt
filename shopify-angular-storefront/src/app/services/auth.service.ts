import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map, catchError, of, tap } from 'rxjs';
import { SHOPIFY_API_ENDPOINT } from '../config/shopify.config';
import {
  ShopifyCustomer,
  CustomerAccessTokenCreateResponse,
  CustomerCreateResponse,
  CustomerQueryResponse,
  AuthState
} from '../models/shopify.interfaces';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private authState = signal<AuthState>({
    isAuthenticated: false,
    customer: null,
    accessToken: null
  });

  private readonly TOKEN_KEY = 'shopify_customer_token';
  private readonly CUSTOMER_KEY = 'shopify_customer_data';

  constructor(private http: HttpClient) {
    this.loadAuthFromStorage();
  }

  private loadAuthFromStorage(): void {
    const token = localStorage.getItem(this.TOKEN_KEY);
    const customerData = localStorage.getItem(this.CUSTOMER_KEY);

    if (token && customerData) {
      try {
        const customer = JSON.parse(customerData);
        this.authState.set({
          isAuthenticated: true,
          customer,
          accessToken: token
        });
      } catch (error) {
        console.error('Error loading auth from storage:', error);
        this.clearAuth();
      }
    }
  }

  login(email: string, password: string): Observable<boolean> {
    const mutation = `
      mutation customerAccessTokenCreate($input: CustomerAccessTokenCreateInput!) {
        customerAccessTokenCreate(input: $input) {
          customerAccessToken {
            accessToken
            expiresAt
          }
          customerUserErrors {
            code
            field
            message
          }
        }
      }
    `;

    return this.http.post<CustomerAccessTokenCreateResponse>(SHOPIFY_API_ENDPOINT, {
      query: mutation,
      variables: {
        input: {
          email,
          password
        }
      }
    }).pipe(
      map(response => {
        if (response.data.customerAccessTokenCreate.customerUserErrors.length > 0) {
          console.error('Login errors:', response.data.customerAccessTokenCreate.customerUserErrors);
          return false;
        }

        const tokenData = response.data.customerAccessTokenCreate.customerAccessToken;
        if (tokenData) {
          localStorage.setItem(this.TOKEN_KEY, tokenData.accessToken);
          this.fetchCustomerData(tokenData.accessToken).subscribe();
          return true;
        }
        return false;
      }),
      catchError(error => {
        console.error('Error during login:', error);
        return of(false);
      })
    );
  }

  register(email: string, password: string, firstName?: string, lastName?: string): Observable<boolean> {
    const mutation = `
      mutation customerCreate($input: CustomerCreateInput!) {
        customerCreate(input: $input) {
          customer {
            id
            email
            firstName
            lastName
            displayName
            phone
          }
          customerUserErrors {
            code
            field
            message
          }
        }
      }
    `;

    return this.http.post<CustomerCreateResponse>(SHOPIFY_API_ENDPOINT, {
      query: mutation,
      variables: {
        input: {
          email,
          password,
          firstName,
          lastName
        }
      }
    }).pipe(
      map(response => {
        if (response.data.customerCreate.customerUserErrors.length > 0) {
          console.error('Registration errors:', response.data.customerCreate.customerUserErrors);
          return false;
        }

        if (response.data.customerCreate.customer) {
          this.login(email, password).subscribe();
          return true;
        }
        return false;
      }),
      catchError(error => {
        console.error('Error during registration:', error);
        return of(false);
      })
    );
  }

  private fetchCustomerData(accessToken: string): Observable<ShopifyCustomer | null> {
    const query = `
      query getCustomer($customerAccessToken: String!) {
        customer(customerAccessToken: $customerAccessToken) {
          id
          email
          firstName
          lastName
          displayName
          phone
        }
      }
    `;

    return this.http.post<CustomerQueryResponse>(SHOPIFY_API_ENDPOINT, {
      query,
      variables: {
        customerAccessToken: accessToken
      }
    }).pipe(
      map(response => {
        const customer = response.data.customer;
        if (customer) {
          localStorage.setItem(this.CUSTOMER_KEY, JSON.stringify(customer));
          this.authState.set({
            isAuthenticated: true,
            customer,
            accessToken
          });
        }
        return customer;
      }),
      catchError(error => {
        console.error('Error fetching customer data:', error);
        return of(null);
      })
    );
  }

  logout(): void {
    this.clearAuth();
  }

  private clearAuth(): void {
    localStorage.removeItem(this.TOKEN_KEY);
    localStorage.removeItem(this.CUSTOMER_KEY);
    this.authState.set({
      isAuthenticated: false,
      customer: null,
      accessToken: null
    });
  }

  getAuthState() {
    return this.authState.asReadonly();
  }

  isAuthenticated(): boolean {
    return this.authState().isAuthenticated;
  }

  getCustomer() {
    return this.authState().customer;
  }
}
