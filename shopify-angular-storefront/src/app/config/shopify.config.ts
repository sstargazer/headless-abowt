import { environment } from '../../environments/environment';

export const shopifyConfig = {
  shopDomain: environment.shopify.shopDomain,
  apiVersion: environment.shopify.apiVersion,
  storefrontToken: environment.shopify.storefrontToken
};

export const SHOPIFY_API_ENDPOINT = `https://${shopifyConfig.shopDomain}/api/${shopifyConfig.apiVersion}/graphql.json`;
