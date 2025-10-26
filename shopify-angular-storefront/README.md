# Shopify Angular Storefront

A headless e-commerce frontend application built with **Angular 18+** using standalone components and the Shopify Storefront API.

## Features

- ✅ Angular 18+ with Standalone Components architecture
- ✅ TailwindCSS for responsive, mobile-first design
- ✅ Shopify Storefront API integration with GraphQL
- ✅ Product browsing and listing
- ✅ Shopping cart management with checkout redirect
- ✅ Customer authentication (see Authentication Notes below)
- ✅ Customer profile management
- ✅ Protected routes with functional guards
- ✅ Angular Signals for reactive state management
- ✅ LocalStorage persistence for cart and session data
- ✅ HTTP interceptor for API token injection
- ✅ Error handling and loading states

## Project Structure

```
src/
├── app/
│   ├── components/          # Standalone components
│   │   ├── header/         # Navigation with cart badge
│   │   ├── login/          # Customer login
│   │   ├── register/       # Customer registration
│   │   ├── products/       # Product listing
│   │   ├── cart/           # Shopping cart
│   │   └── profile/        # Customer profile
│   ├── services/           # Business logic services
│   ├── guards/             # Route guards
│   ├── interceptors/       # HTTP interceptors
│   ├── models/             # TypeScript interfaces
│   └── config/             # Configuration files
└── environments/           # Environment-specific configs
```

## Getting Started

### Prerequisites

- Node.js 20+
- npm or yarn
- A Shopify store with Storefront API access

### Installation

1. **Clone the repository** (or use this Repl)

2. **Install dependencies:**
   ```bash
   cd shopify-angular-storefront
   npm install
   ```

3. **Configure Shopify credentials:**
   
   Edit `src/environments/environment.development.ts`:
   ```typescript
   export const environment = {
     production: false,
     shopify: {
       shopDomain: 'your-store.myshopify.com',      // Your Shopify store domain
       apiVersion: '2025-01',                        // API version
       storefrontToken: 'your-storefront-token-here' // Storefront API token
     }
   };
   ```

   **To get your Storefront API credentials:**
   - Go to your Shopify Admin → Apps → Develop apps
   - Create a new app or use existing one
   - Enable Storefront API
   - Copy your Storefront Access Token

4. **Start the development server:**
   ```bash
   npm start
   ```

5. **Open your browser:**
   Navigate to `http://localhost:5000`

## Authentication Notes

### Current Implementation

This demo uses the **Shopify Storefront API** with traditional password-based authentication via the `customerAccessTokenCreate` mutation. This allows users to:
- Register new accounts
- Login with email/password
- View their profile
- Manage shopping cart

### True Passwordless Authentication

For **production-ready passwordless authentication** with magic links/one-time codes, you would need to implement the **Shopify Customer Account API** which uses:
- OAuth 2.0 with PKCE (Proof Key for Code Exchange)
- Shopify-hosted authentication pages
- One-time codes sent via email/SMS
- No password storage

**Why not implemented here?**
The Customer Account API requires:
- Server-side OAuth flow implementation
- Proper PKCE implementation
- Redirect URLs configuration in Shopify Partner dashboard
- More complex setup not suitable for a simple demo

**For production apps**, consider:
1. Using Shopify's Hydrogen framework (has built-in Customer Account API support)
2. Implementing OAuth 2.0 + PKCE flow
3. Following [Shopify's Customer Account API guide](https://shopify.dev/docs/custom-storefronts/building-with-the-customer-account-api)

## Available Routes

- `/` - Redirects to products page
- `/login` - Customer login page
- `/register` - Customer registration page  
- `/products` - Product listing (default page)
- `/cart` - Shopping cart
- `/profile` - Customer profile (protected, requires login)

## Key Technologies

- **Angular 18+** - Modern standalone components
- **TailwindCSS 4** - Utility-first CSS framework
- **TypeScript** - Type-safe development
- **RxJS** - Reactive programming
- **Shopify Storefront API** - Headless commerce backend

## Environment Configuration

The app uses Angular's environment system:

- **Development**: `src/environments/environment.development.ts`
- **Production**: `src/environments/environment.ts`

Configuration is automatically swapped based on build mode.

## Building for Production

```bash
# Build production bundle
npm run build

# The output will be in the `dist/` folder
```

## Architecture Highlights

### Standalone Components
No `NgModule` required - all components are standalone with their own imports.

### Functional Guards
Uses modern functional route guards instead of class-based guards:
```typescript
export const authGuard: CanActivateFn = (route, state) => { /* ... */ };
```

### HTTP Interceptor
Functional interceptor automatically adds Storefront API token to requests:
```typescript
export const shopifyInterceptor: HttpInterceptorFn = (req, next) => { /* ... */ };
```

### Angular Signals
Reactive state management using Angular's new Signals API:
```typescript
private cart = signal<ShopifyCart | null>(null);
```

## Development

The dev server is configured to:
- Run on port 5000
- Bind to 0.0.0.0 (accessible from anywhere)
- Allow all hosts (required for Replit iframe proxy)

## Common Issues

### Products not loading?
- Check your Storefront API token is valid
- Verify your shop domain is correct
- Ensure Storefront API is enabled in your Shopify app settings

### Authentication failing?
- Verify you have customer accounts enabled in your Shopify store
- Check that customers can create accounts
- Ensure password meets minimum requirements

### Cart not persisting?
- Cart data is stored in localStorage
- Check browser console for errors
- Verify Shopify API responses

## Security Notes

⚠️ **Important Security Considerations:**

1. **Never commit real API tokens** to version control
2. **Use environment variables** for sensitive data
3. **Storefront API tokens are public** but have limited permissions
4. **Cart checkout redirects to Shopify's secure checkout** - never build custom payment processing

## Contributing

This is a demo application showcasing Angular + Shopify integration. Feel free to fork and adapt for your needs!

## Resources

- [Angular Documentation](https://angular.dev)
- [Shopify Storefront API](https://shopify.dev/docs/api/storefront)
- [TailwindCSS Documentation](https://tailwindcss.com)
- [Shopify Customer Account API](https://shopify.dev/docs/api/customer)

## License

MIT License - feel free to use this code for learning and projects!
