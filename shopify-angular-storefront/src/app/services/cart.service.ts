import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map, catchError, of, tap } from 'rxjs';
import { SHOPIFY_API_ENDPOINT } from '../config/shopify.config';
import {
  ShopifyCart,
  CartCreateResponse,
  CartLinesAddResponse,
  CartLinesUpdateResponse,
  CartLinesRemoveResponse,
  CartQueryResponse
} from '../models/shopify.interfaces';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cart = signal<ShopifyCart | null>(null);
  private cartCount = signal<number>(0);
  private readonly CART_ID_KEY = 'shopify_cart_id';

  constructor(private http: HttpClient) {
    this.loadCartFromStorage();
  }

  private loadCartFromStorage(): void {
    const cartId = localStorage.getItem(this.CART_ID_KEY);
    if (cartId) {
      this.fetchCart(cartId).subscribe();
    }
  }

  private fetchCart(cartId: string): Observable<ShopifyCart | null> {
    const query = `
      query getCart($cartId: ID!) {
        cart(id: $cartId) {
          id
          checkoutUrl
          lines(first: 50) {
            edges {
              node {
                id
                quantity
                merchandise {
                  ... on ProductVariant {
                    id
                    title
                    product {
                      title
                      featuredImage {
                        url
                        altText
                      }
                    }
                    price {
                      amount
                      currencyCode
                    }
                  }
                }
              }
            }
          }
          cost {
            totalAmount {
              amount
              currencyCode
            }
            subtotalAmount {
              amount
              currencyCode
            }
          }
        }
      }
    `;

    return this.http.post<CartQueryResponse>(SHOPIFY_API_ENDPOINT, {
      query,
      variables: { cartId }
    }).pipe(
      map(response => {
        if (response.data.cart) {
          this.updateCartState(response.data.cart);
        }
        return response.data.cart;
      }),
      catchError(error => {
        console.error('Error fetching cart:', error);
        return of(null);
      })
    );
  }

  createCart(): Observable<ShopifyCart | null> {
    const mutation = `
      mutation createCart {
        cartCreate {
          cart {
            id
            checkoutUrl
            lines(first: 50) {
              edges {
                node {
                  id
                  quantity
                  merchandise {
                    ... on ProductVariant {
                      id
                      title
                      product {
                        title
                        featuredImage {
                          url
                          altText
                        }
                      }
                      price {
                        amount
                        currencyCode
                      }
                    }
                  }
                }
              }
            }
            cost {
              totalAmount {
                amount
                currencyCode
              }
              subtotalAmount {
                amount
                currencyCode
              }
            }
          }
          userErrors {
            field
            message
          }
        }
      }
    `;

    return this.http.post<CartCreateResponse>(SHOPIFY_API_ENDPOINT, {
      query: mutation
    }).pipe(
      map(response => {
        if (response.data.cartCreate.userErrors.length > 0) {
          console.error('Cart creation errors:', response.data.cartCreate.userErrors);
          return null;
        }
        const cart = response.data.cartCreate.cart;
        if (cart) {
          localStorage.setItem(this.CART_ID_KEY, cart.id);
          this.updateCartState(cart);
        }
        return cart;
      }),
      catchError(error => {
        console.error('Error creating cart:', error);
        return of(null);
      })
    );
  }

  addToCart(variantId: string, quantity: number = 1): Observable<ShopifyCart | null> {
    const cartId = localStorage.getItem(this.CART_ID_KEY);

    if (!cartId) {
      return this.createCart().pipe(
        map(cart => {
          if (cart) {
            this.addToCart(variantId, quantity).subscribe();
          }
          return cart;
        })
      );
    }

    const mutation = `
      mutation addToCart($cartId: ID!, $lines: [CartLineInput!]!) {
        cartLinesAdd(cartId: $cartId, lines: $lines) {
          cart {
            id
            checkoutUrl
            lines(first: 50) {
              edges {
                node {
                  id
                  quantity
                  merchandise {
                    ... on ProductVariant {
                      id
                      title
                      product {
                        title
                        featuredImage {
                          url
                          altText
                        }
                      }
                      price {
                        amount
                        currencyCode
                      }
                    }
                  }
                }
              }
            }
            cost {
              totalAmount {
                amount
                currencyCode
              }
              subtotalAmount {
                amount
                currencyCode
              }
            }
          }
          userErrors {
            field
            message
          }
        }
      }
    `;

    return this.http.post<CartLinesAddResponse>(SHOPIFY_API_ENDPOINT, {
      query: mutation,
      variables: {
        cartId,
        lines: [{ merchandiseId: variantId, quantity }]
      }
    }).pipe(
      map(response => {
        if (response.data.cartLinesAdd.userErrors.length > 0) {
          console.error('Add to cart errors:', response.data.cartLinesAdd.userErrors);
          return null;
        }
        const cart = response.data.cartLinesAdd.cart;
        this.updateCartState(cart);
        return cart;
      }),
      catchError(error => {
        console.error('Error adding to cart:', error);
        return of(null);
      })
    );
  }

  updateCartLine(lineId: string, quantity: number): Observable<ShopifyCart | null> {
    const cartId = localStorage.getItem(this.CART_ID_KEY);
    if (!cartId) return of(null);

    const mutation = `
      mutation updateCartLine($cartId: ID!, $lines: [CartLineUpdateInput!]!) {
        cartLinesUpdate(cartId: $cartId, lines: $lines) {
          cart {
            id
            checkoutUrl
            lines(first: 50) {
              edges {
                node {
                  id
                  quantity
                  merchandise {
                    ... on ProductVariant {
                      id
                      title
                      product {
                        title
                        featuredImage {
                          url
                          altText
                        }
                      }
                      price {
                        amount
                        currencyCode
                      }
                    }
                  }
                }
              }
            }
            cost {
              totalAmount {
                amount
                currencyCode
              }
              subtotalAmount {
                amount
                currencyCode
              }
            }
          }
          userErrors {
            field
            message
          }
        }
      }
    `;

    return this.http.post<CartLinesUpdateResponse>(SHOPIFY_API_ENDPOINT, {
      query: mutation,
      variables: {
        cartId,
        lines: [{ id: lineId, quantity }]
      }
    }).pipe(
      map(response => {
        if (response.data.cartLinesUpdate.userErrors.length > 0) {
          console.error('Update cart errors:', response.data.cartLinesUpdate.userErrors);
          return null;
        }
        const cart = response.data.cartLinesUpdate.cart;
        this.updateCartState(cart);
        return cart;
      }),
      catchError(error => {
        console.error('Error updating cart:', error);
        return of(null);
      })
    );
  }

  removeFromCart(lineId: string): Observable<ShopifyCart | null> {
    const cartId = localStorage.getItem(this.CART_ID_KEY);
    if (!cartId) return of(null);

    const mutation = `
      mutation removeFromCart($cartId: ID!, $lineIds: [ID!]!) {
        cartLinesRemove(cartId: $cartId, lineIds: $lineIds) {
          cart {
            id
            checkoutUrl
            lines(first: 50) {
              edges {
                node {
                  id
                  quantity
                  merchandise {
                    ... on ProductVariant {
                      id
                      title
                      product {
                        title
                        featuredImage {
                          url
                          altText
                        }
                      }
                      price {
                        amount
                        currencyCode
                      }
                    }
                  }
                }
              }
            }
            cost {
              totalAmount {
                amount
                currencyCode
              }
              subtotalAmount {
                amount
                currencyCode
              }
            }
          }
          userErrors {
            field
            message
          }
        }
      }
    `;

    return this.http.post<CartLinesRemoveResponse>(SHOPIFY_API_ENDPOINT, {
      query: mutation,
      variables: {
        cartId,
        lineIds: [lineId]
      }
    }).pipe(
      map(response => {
        if (response.data.cartLinesRemove.userErrors.length > 0) {
          console.error('Remove from cart errors:', response.data.cartLinesRemove.userErrors);
          return null;
        }
        const cart = response.data.cartLinesRemove.cart;
        this.updateCartState(cart);
        return cart;
      }),
      catchError(error => {
        console.error('Error removing from cart:', error);
        return of(null);
      })
    );
  }

  private updateCartState(cart: ShopifyCart): void {
    this.cart.set(cart);
    const totalItems = cart.lines.edges.reduce((sum, edge) => sum + edge.node.quantity, 0);
    this.cartCount.set(totalItems);
  }

  getCart() {
    return this.cart.asReadonly();
  }

  getCartCount() {
    return this.cartCount.asReadonly();
  }

  checkout(): void {
    const currentCart = this.cart();
    if (currentCart?.checkoutUrl) {
      window.location.href = currentCart.checkoutUrl;
    }
  }
}
