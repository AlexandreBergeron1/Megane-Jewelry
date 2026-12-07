import { create } from 'zustand';
import { currentCart } from "@wix/ecom";
import { WixClient } from '@/context/wixContext';

type CartState = {
    cart: currentCart.Cart;
    isLoading: boolean;
    counter: number;
    getCart: (wixClient: WixClient) => void;
    addItem: (wixClient: WixClient, productId: string, variantId: string, quantity: number, modifiers?: Record<string, string>) => Promise<void>;
    removeItem: (wixClient: WixClient, itemId: string) => void;
}

export const useCartStore = create<CartState>((set) => ({
    cart: {} as currentCart.Cart,
    isLoading: true,
    counter: 0,
    getCart: async (wixClient) => {
    try {
        const cart = await wixClient.currentCart.getCurrentCart();
        set({
            cart: cart || ({} as currentCart.Cart),
            isLoading: false,
            counter: cart?.lineItems?.length || 0,
        });
    } catch (err: any) {
        // 404 means this visitor has no cart yet, which is normal
        if (err?.response?.status !== 404 && err?.httpStatus !== 404) {
            console.error("getCart failed:", err);
        }
        set({
            cart: {} as currentCart.Cart,
            isLoading: false,
            counter: 0,
        });
    }
},
    addItem: async (wixClient, productId, variantId, quantity, modifiers = {}) => {
    set((state) => ({ ...state, isLoading: true }));

    const PLACEHOLDER = "00000000-0000-0000-0000-000000000000";
    const hasRealVariant = !!variantId && variantId !== PLACEHOLDER;

    const modifierGroups = Object.entries(modifiers).map(([groupName, value]) => ({
        name: { original: groupName, translated: groupName },
        modifiers: [{
            id: value,
            label: { original: value, translated: value },
            details: { original: value, translated: value },
            price: { amount: "0" },
            quantity: 1,
        }],
    }));

    console.log("addToCurrentCart modifiers:", JSON.stringify(modifierGroups));

    const response = await wixClient.currentCart.addToCurrentCart({
        lineItems: [{
            catalogReference: {
                appId: process.env.NEXT_PUBLIC_WIX_APP_ID!,
                catalogItemId: productId,
                ...(hasRealVariant && { options: { variantId } }),
            },
            quantity,
            ...(modifierGroups.length > 0 && { modifierGroups }),
        }],
    });

    console.log("addItem raw response:", JSON.stringify(response));

    set({
        cart: response.cart || ({} as currentCart.Cart),
        counter: response.cart?.lineItems?.length || 0,
        isLoading: false,
    });
},
    removeItem: async (wixClient, itemId) => { 
        set((state) => ({ ...state, isLoading: true }));
        const response = await wixClient.currentCart.removeLineItemsFromCurrentCart([itemId]); 
        set({
            cart: response.cart || {} as currentCart.Cart,
            counter: response.cart?.lineItems?.length || 0,
            isLoading: false,
        });
    },
}));