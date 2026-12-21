// lib/wixServerClient.ts
import { createClient, ApiKeyStrategy } from "@wix/sdk";
import { products, collections, customizationsV3, productsV3, catalogVersioning } from "@wix/stores";
import { categories } from "@wix/categories";
import {  orders } from "@wix/ecom";

export const wixServerClient = createClient({
  auth: ApiKeyStrategy({
    apiKey: process.env.WIX_API_KEY!,
    siteId: process.env.WIX_SITE_ID!,
    accountId: process.env.WIX_ACCOUNT_ID!,
  }),
  modules: { products, collections, categories, customizationsV3, productsV3, catalogVersioning, orders },
});