// lib/wixServerClient.ts
console.log("WIX_API_KEY present at build:", !!process.env.WIX_API_KEY);

import { createClient, ApiKeyStrategy } from "@wix/sdk";
import { products, collections } from "@wix/stores";
import { customizationsV3 } from "@wix/stores";
import { categories } from "@wix/categories";
import { productsV3 } from "@wix/stores";
import { catalogVersioning } from "@wix/stores";

export const wixServerClient = createClient({
  auth: ApiKeyStrategy({
    apiKey: process.env.WIX_API_KEY!,
    siteId: process.env.WIX_SITE_ID!,
    accountId: process.env.WIX_ACCOUNT_ID!,
  }),
  modules: { products, collections, categories, customizationsV3, productsV3, catalogVersioning },
});