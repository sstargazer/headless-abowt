export interface ShopifyProduct {
  id: string;
  title: string;
  description: string;
  featuredImage: {
    url: string;
    altText: string | null;
  } | null;
  variants: {
    edges: Array<{
      node: ShopifyVariant;
    }>;
  };
}

export interface ShopifyVariant {
  id: string;
  price: {
    amount: string;
    currencyCode: string;
  };
}

export interface ShopifyCart {
  id: string;
  checkoutUrl: string;
  lines: {
    edges: Array<{
      node: ShopifyCartLine;
    }>;
  };
  cost: {
    totalAmount: {
      amount: string;
      currencyCode: string;
    };
    subtotalAmount: {
      amount: string;
      currencyCode: string;
    };
  };
}

export interface ShopifyCartLine {
  id: string;
  quantity: number;
  merchandise: {
    id: string;
    title: string;
    product: {
      title: string;
      featuredImage: {
        url: string;
        altText: string | null;
      } | null;
    };
    price: {
      amount: string;
      currencyCode: string;
    };
  };
}

export interface ShopifyCustomer {
  id: string;
  email: string;
  firstName: string | null;
  lastName: string | null;
  displayName: string;
  phone: string | null;
}

export interface ProductsResponse {
  data: {
    products: {
      edges: Array<{
        node: ShopifyProduct;
      }>;
    };
  };
}

export interface CartCreateResponse {
  data: {
    cartCreate: {
      cart: ShopifyCart;
      userErrors: Array<{
        field: string[];
        message: string;
      }>;
    };
  };
}

export interface CartLinesAddResponse {
  data: {
    cartLinesAdd: {
      cart: ShopifyCart;
      userErrors: Array<{
        field: string[];
        message: string;
      }>;
    };
  };
}

export interface CartLinesUpdateResponse {
  data: {
    cartLinesUpdate: {
      cart: ShopifyCart;
      userErrors: Array<{
        field: string[];
        message: string;
      }>;
    };
  };
}

export interface CartLinesRemoveResponse {
  data: {
    cartLinesRemove: {
      cart: ShopifyCart;
      userErrors: Array<{
        field: string[];
        message: string;
      }>;
    };
  };
}

export interface CartQueryResponse {
  data: {
    cart: ShopifyCart | null;
  };
}

export interface CustomerAccessTokenCreateResponse {
  data: {
    customerAccessTokenCreate: {
      customerAccessToken: {
        accessToken: string;
        expiresAt: string;
      } | null;
      customerUserErrors: Array<{
        code: string;
        field: string[] | null;
        message: string;
      }>;
    };
  };
}

export interface CustomerCreateResponse {
  data: {
    customerCreate: {
      customer: ShopifyCustomer | null;
      customerUserErrors: Array<{
        code: string;
        field: string[] | null;
        message: string;
      }>;
    };
  };
}

export interface CustomerQueryResponse {
  data: {
    customer: ShopifyCustomer | null;
  };
}

export interface AuthState {
  isAuthenticated: boolean;
  customer: ShopifyCustomer | null;
  accessToken: string | null;
}
