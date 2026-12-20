"use client";
import { useWixClient } from "@/context/wixContext";
import Image from "next/image";
import { useEffect } from "react";
import { useCartStore } from "@/hooks/useCartStore";
import { media as WixMedia } from "@wix/sdk";
import { useRouter } from "next/navigation";

const CartModal = () => {
    const wixClient = useWixClient();
    const { cart, isLoading, getCart, removeItem } = useCartStore();
    const router = useRouter();

    const subtotal = (cart.lineItems ?? []).reduce(
        (sum, item) => sum + Number(item.pricing?.totalPrice?.amount ?? 0),
        0
    );

    const getLineDetails = (item: any): string[] => {
        const details: string[] = [];

        // Size and other modifiers, from modifierGroups
        (item.modifierGroups ?? []).forEach((group: any) => {
            (group.modifiers ?? []).forEach((mod: any) => {
             const label = mod.label?.original ?? mod.details?.original;
             if (label) details.push(`${group.name?.original ?? "Option"}: ${label}`);
            });
        });

        // Color (a variant option), from catalogReference.options
        const variantOptions = item.source?.catalogReference?.options?.options ?? {};
        Object.entries(variantOptions).forEach(([key, value]) => {
            details.push(`${key}: ${value}`);
        });

        return details;
    };

    const handleCheckout = async () => {
       console.log("cart keys:", Object.keys(cart));
console.log("checkoutId:", cart.purchaseFlowId);
    try {
        const checkoutId = cart.purchaseFlowId;
        if (!checkoutId) {
            console.error("No checkout ID on the cart");
            return;
        }

        const redirect = await wixClient.redirects.createRedirectSession({
    ecomCheckout: { checkoutId: cart._id! },
    callbacks: {
        postFlowUrl: "https://meganejewelry.com",
        thankYouPageUrl: "https://meganejewelry.com/thank-you",
    },
});

window.location.href = redirect.redirectSession?.fullUrl ?? "";
    } catch (err) {
        console.error("Checkout failed:", err);
    }
};


    useEffect(() => {
        getCart(wixClient);
    }, [wixClient, getCart]);

    return (
        <div className="w-max absolute p-4 rounded-md shadow-md bg-white top-12 right-0 flex flex-col gap-6 z-20">
            {!cart.lineItems ? (
                <div>Cart is empty.</div>
            ) : (
                <>
                    <h2 className="text-xl">Shopping Cart</h2>
                    {/* LIST */}
                    <div className="flex flex-col gap-8">
                       {cart.lineItems.map((item) => {
                            console.log("line modifiers:", item.name?.original, JSON.stringify(item.modifierGroups));
                            console.log("getLineDetails:", getLineDetails(item));
                         return (
                        <div className="flex gap-4" key={item._id}>
                            {item.attributes?.image && (
                                <Image
                                    src={WixMedia.getScaledToFillImageUrl(item.attributes.image, 72, 96, {}) ?? "/category.png"}
                                    alt={item.name?.original ?? "Product image"}
                                    width={72}
                                    height={96}
                                    className="object-cover rounded-md"
                                />
                            )}
                            <div className="flex flex-col justify-between w-full">
                                  <div>
                                    <div className="flex items-center justify-between gap-8">
                                        <h3 className="font-semibold">{item.name?.original}</h3>
                                        <p className="flex items-center gap-2 p-1 text-sm text-gray-500">
                                              {(item.quantityInfo?.requestedQuantity ?? 0) > 1 && (
                                                 <span className="text-xs text-gray-700">{item.quantityInfo?.requestedQuantity} x </span>
                                             )}
                                            ${item.pricing?.totalPrice?.amount}
                                           </p>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                           <span className="text-gray-500">Qty. {item.quantityInfo?.requestedQuantity}</span>
                                           <span
                                            className="text-red"
                                             style={{ cursor: isLoading ? "not-allowed" : "pointer" }}
                                             onClick={() => removeItem(wixClient, item._id!)}
                                        >
                                            Remove
                                        </span>
                                       </div>

                                    <div className="flex flex-col gap-4">
                                           {getLineDetails(item).map((detail) => (
                                               <span key={detail} className="text-sm text-gray-500">{detail}</span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                           </div>
                            );
                        })}
                    </div>
                    {/* BOTTOM */}
                    <div className="flex flex-col gap-4">
                        <div className="flex items-center justify-between">
                            <span className="font-semibold">Subtotal</span>
                            <span className="font-semibold">${subtotal.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between gap-5 text-sm">
                            <button className="ring-gray-300 text-black py-3 px-4 ring-1 rounded-md hover:bg-black hover:text-white">View Cart</button>
                            <button className="bg-black text-white py-3 px-4 rounded-md hover:bg-gray-600 disabled:cursor-not-allowed disabled:opacity-75" onClick={handleCheckout} disabled={isLoading}>Checkout</button>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
};

export default CartModal;