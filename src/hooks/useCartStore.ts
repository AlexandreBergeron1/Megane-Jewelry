import { create } from 'zustand';
import { currentCartV2 } from "@wix/ecom";
import { WixClient } from '@/context/wixContext';
import { cartV2 } from "@wix/ecom";


const choicesCache = new Map<string, { _id?: string; name?: string }[]>();

const getModifierChoices = async (groupName: string) => {
    if (choicesCache.has(groupName)) return choicesCache.get(groupName)!;

    const res = await fetch(`/api/modifier-choices?name=${encodeURIComponent(groupName)}`);
    const data = await res.json();
    const choices = data.choices ?? [];

    if (choices.length > 0) choicesCache.set(groupName, choices);
    return choices;
};
const choiceIdFor = (sizeName: string, choices: { _id?: string; name?: string }[]) => {
    const id = choices.find((c) => c.name === sizeName)?._id;
    if (!id) console.warn("No Size modifier choice for:", sizeName);
    return id;
};

type CartState = {
    cart: currentCartV2.Cart;
    isLoading: boolean;
    counter: number;
    getCart: (wixClient: WixClient) => void;
    addItem: (wixClient: WixClient, productId: string, variantId: string, quantity: number, modifiers?: Record<string, string>, stockNumber?: number) => Promise<void>;
    removeItem: (wixClient: WixClient, itemId: string) => void;
}

export const useCartStore = create<CartState>((set, get) => ({
    cart: {} as currentCartV2.Cart,
    isLoading: true,
    counter: 0,
   getCart: async (wixClient) => {
    try {
        const response = await wixClient.currentCartV2.getCurrentCart();
        const cart = response.cart ?? ({} as currentCartV2.Cart);
        console.log("getCart visitor:", cart?.customerInfo?.visitorId, "lineItems:", cart?.lineItems?.length);

        set({
            cart: cart || ({} as currentCartV2.Cart),
            isLoading: false,
            counter: cart?.lineItems?.length || 0,
        });
    } catch (err: any) {
        if (err?.response?.status !== 404 && err?.httpStatus !== 404) {
            console.error("getCart failed:", err);
        }
        set({ cart: {} as currentCartV2.Cart, isLoading: false, counter: 0 });
    }
},
addItem: async (wixClient, productId, variantId, quantity, modifiers = {}, stockNumber = Infinity) => {
    set((state) => ({ ...state, isLoading: true }));

    const PLACEHOLDER = "00000000-0000-0000-0000-000000000000";
    const hasRealVariant = !!variantId && variantId !== PLACEHOLDER;

    const inCart = (get().cart.lineItems ?? [])
    .filter((item) => item.source?.catalogReference?.catalogItemId === productId)
    .reduce((sum, item) => sum + (item.quantityInfo?.requestedQuantity ?? 0), 0);

    if (inCart + quantity > stockNumber) {
        console.warn("Not enough stock for", productId);
        set({ isLoading: false });
        return;
    }

    const groupEntries = await Promise.all(
        Object.entries(modifiers).map(async ([groupName, value]) => {
            const choices = await getModifierChoices(groupName);
            return { groupName, value, choiceId: choiceIdFor(value, choices) };
        })
    );

    const modifierGroups = groupEntries.map(({ groupName, value, choiceId }) => ({
        name: { original: groupName, translated: groupName },
        modifiers: [{
            id: choiceId,
            label: { original: value, translated: value },
            details: { original: value, translated: value },
            price: { amount: "0" },
            quantity: 1,
        }],
    }));

    console.log("modifierGroups sent:", JSON.stringify(modifierGroups));
    console.log("groupEntries sent:", JSON.stringify(groupEntries));

    try {
    const response = await wixClient.currentCartV2.addLineItemsToCurrentCart({
        catalogItems: [{
            catalogReference: {
                appId: "1380b703-ce81-ff05-f115-39571d94dfcd",
                catalogItemId: productId,
                ...(hasRealVariant && { options: { variantId } }),
            },
            quantity,
            ...(modifierGroups.length > 0 && { modifierGroups }),
        }],
    });
    console.log("line modifierGroups in response:", JSON.stringify(response.cart?.lineItems?.[0]?.modifierGroups));
    console.log("addItem v2 raw response:", JSON.stringify(response));
    set({
        cart: response.cart || ({} as currentCartV2.Cart),
        counter: response.cart?.lineItems?.length || 0,
        isLoading: false,
    });
} catch (err) {
    console.error("addItem v2 failed:", err);
    set({ isLoading: false });
}
},
    removeItem: async (wixClient, itemId) => { 
        set((state) => ({ ...state, isLoading: true }));
        const response = await wixClient.currentCartV2.removeLineItemsFromCurrentCart([itemId]); 
        set({
            cart: response.cart || ({} as currentCartV2.Cart),
            counter: response.cart?.lineItems?.length || 0,
            isLoading: false,
        });
    },
    getCheckoutUrl: async (wixClient: WixClient) => {
            console.log("Please work:", Object.keys(wixClient.cartV2));
            console.log(Object.keys(wixClient.cartV2 ?? {}));

    const cartId = get().cart._id;
    if (!cartId) {
        console.warn("No cart to check out");
        return null;
    }
    const response = await wixClient.cartV2.getCheckoutUrl(cartId, {});
    return response.checkoutUrl ?? null;
},
}));