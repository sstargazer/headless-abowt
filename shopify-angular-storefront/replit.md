# Shopify Angular Storefront

## Overview
A headless e-commerce frontend application built with Angular 18+ using standalone components and the Shopify Storefront API. The application features product browsing, shopping cart management, customer authentication, and customer profile functionality.

## Recent Changes (October 26, 2025)
- Initial project setup with Angular 18+ and standalone components architecture
- TailwindCSS 4 configuration with @tailwindcss/postcss
- Shopify Storefront API integration with GraphQL
- HTTP interceptor for automatic token injection and error handling
- Angular environment system for Shopify credentials configuration
- Services implemented: ProductsService, CartService, AuthService
- Components created: Header, Login, Register, Products, Cart, Profile
- Authentication guard for protected routes
- Angular Router configuration with functional guards
- Shopping cart with localStorage persistence
- Responsive UI with product cards, loading states, and cart badge
- Fixed environment variable loading from Angular environment files

## Project Architecture

### Technology Stack
- **Frontend Framework**: Angular 18+ with Standalone Components
- **Styling**: TailwindCSS 4
- **State Management**: Angular Signals
- **HTTP Client**: Angular HttpClient with functional interceptors
- **Routing**: Angular Router with functional guards
- **Backend Integration**: Shopify Storefront API (GraphQL)

### Directory Structure
```
src/
├── app/
│   ├── components/
│   │   ├── header/          - Navigation header with cart badge
│   │   ├── login/           - Customer login page
│   │   ├── register/        - Customer registration page
│   │   ├── products/        - Product listing with add-to-cart
│   │   ├── cart/            - Shopping cart management
│   │   └── profile/         - Customer profile page
│   ├── services/
│   │   ├── auth.service.ts        - Authentication and session management
│   │   ├── cart.service.ts        - Cart operations with Shopify API
│   │   └── products.service.ts    - Product fetching and management
│   ├── guards/
│   │   └── auth.guard.ts          - Functional route guard for authentication
│   ├── interceptors/
│   │   └── shopify.interceptor.ts - HTTP interceptor for API requests
│   ├── models/
│   │   └── shopify.interfaces.ts  - TypeScript interfaces for Shopify entities
│   ├── config/
│   │   └── shopify.config.ts      - Shopify API configuration
│   ├── app.ts                     - Main application component
│   ├── app.routes.ts              - Route configuration
│   └── app.config.ts              - Application providers configuration
└── environments/
    ├── environment.ts             - Production environment config
    └── environment.development.ts - Development environment config
```

### Key Features
1. **Standalone Components**: No NgModule or AppModule required
2. **Customer Authentication**: Shopify Storefront API authentication (password-based)
3. **Product Browsing**: GraphQL queries to fetch first 20 products
4. **Shopping Cart**: Full cart management with Shopify checkout redirect
5. **Reactive State**: Angular Signals for cart count and auth state
6. **LocalStorage Persistence**: Cart and session data persisted locally
7. **Responsive Design**: Mobile-first TailwindCSS implementation
8. **Error Handling**: User-friendly error messages and network failure handling
9. **Loading States**: Skeleton loaders and spinners for async operations
10. **Protected Routes**: Auth guard for profile page

### Environment Configuration
Configure your Shopify store credentials in `src/environments/environment.development.ts`:

```typescript
export const environment = {
  production: false,
  shopify: {
    shopDomain: 'your-shop.myshopify.com',
    apiVersion: '2025-01',
    storefrontToken: 'shptka_xxx'
  }
};
```

For production, update `src/environments/environment.ts`.

### Authentication Implementation Notes

**Current Implementation:**
This application uses the Shopify Storefront API with password-based authentication via `customerAccessTokenCreate` mutation. This is suitable for demos and simple storefronts.

**True Passwordless Authentication:**
For production-grade passwordless authentication with one-time codes/magic links, you would need to implement the Shopify Customer Account API which requires:
- OAuth 2.0 with PKCE (Proof Key for Code Exchange)
- Server-side OAuth flow
- Shopify Partner dashboard configuration
- More complex setup

See README.md for detailed explanation and implementation guide.

### Routes
- `/` - Redirects to products page
- `/login` - Customer login
- `/register` - Customer registration
- `/products` - Product listing (default)
- `/cart` - Shopping cart
- `/profile` - Customer profile (protected route)

### Development
The application runs on port 5000 with host 0.0.0.0 to support Replit's iframe proxy. The dev server is configured to allow all hosts for proper preview functionality.

## User Preferences
- Uses standalone components exclusively (no NgModules)
- Functional guards and interceptors
- Angular Signals for reactive state management
- TailwindCSS for styling
- Clean, minimal design with mobile-first approach
- Environment-based configuration

## Next Steps for Users
1. Configure actual Shopify store credentials in `src/environments/environment.development.ts`
2. Get Storefront API token from Shopify Admin → Apps → Develop apps
3. Test product fetching and cart operations
4. Customize styling and branding
5. For production: Implement proper Customer Account API with OAuth 2.0 + PKCE
6. Add additional features like product search, filtering, or wishlist
