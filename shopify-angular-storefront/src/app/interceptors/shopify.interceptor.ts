import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, retry, throwError } from 'rxjs';
import { shopifyConfig, SHOPIFY_API_ENDPOINT } from '../config/shopify.config';

export const shopifyInterceptor: HttpInterceptorFn = (req, next) => {
  if (req.url.includes(shopifyConfig.shopDomain)) {
    const modifiedReq = req.clone({
      setHeaders: {
        'Content-Type': 'application/json',
        'X-Shopify-Storefront-Access-Token': shopifyConfig.storefrontToken
      }
    });

    return next(modifiedReq).pipe(
      retry(2),
      catchError((error: HttpErrorResponse) => {
        let errorMessage = 'An error occurred';
        
        if (error.error instanceof ErrorEvent) {
          errorMessage = `Client Error: ${error.error.message}`;
        } else {
          errorMessage = `Server Error: ${error.status} - ${error.message}`;
        }
        
        console.error('Shopify API Error:', errorMessage);
        return throwError(() => new Error(errorMessage));
      })
    );
  }

  return next(req);
};
