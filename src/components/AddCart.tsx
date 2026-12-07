"use client";
import { useState } from "react";
import { useWixClient } from "@/context/wixContext";
import { useCartStore } from "@/hooks/useCartStore";

const AddCart = ({ productId, variantId, stockNumber, disabled = false, modifiers = {} }: { productId: string; variantId: string; stockNumber: number, disabled?: boolean, modifiers?: Record<string, string>; }) => {

    const [quantity, setQuantity] = useState(1);
    const [isLoading, setIsLoading] = useState(false); //local state
    const { addItem } = useCartStore();

    const wixClient = useWixClient();
    

    const increment = () => {
        if (quantity < stockNumber) setQuantity((prev) => prev + 1);
    };

    const handleAddToCart = async () => {
        if (disabled) return;
        setIsLoading(true);
        await addItem(wixClient, productId, variantId, quantity, modifiers);
        setIsLoading(false);
    };

    return (
        <div className="flex flex-col gap-4">
            <h4 className="font-medium">Add a quantity</h4>
            <div className="flex justify-left gap-10 items-center">
                <div className="flex items-center gap-4">
                    <button
                        className="w-10 h-10 flex items-center justify-center border border-gray-500 rounded-full transition-opacity hover:bg-black hover:border-black hover:text-white disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-transparent disabled:hover:text-current disabled:hover:border-gray-500"
                        onClick={increment}
                     disabled={quantity >= stockNumber}
                    >
                     +
                    </button>

                    <span className="text-md font-bold">{quantity}</span>

                    <button
                        className="w-10 h-10 flex items-center justify-center border border-gray-500 rounded-full transition-opacity hover:bg-black hover:border-black hover:text-white disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-transparent disabled:hover:text-current disabled:hover:border-gray-500"
                        onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                        disabled={quantity <= 1}
                    >
                     -
                    </button>
                </div>
                {stockNumber < 3 && (
                    <div className="text-sm">Only <span className="font-bold">{stockNumber} items</span> left!</div>
                )}
            </div>
            <button
                onClick={handleAddToCart}
                disabled={disabled || isLoading}
                className="w-36 text-sm bg-black text-white py-2 px-4 rounded-md transition-opacity hover:bg-gray-800 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-black"
>
                {isLoading ? "Adding..." : disabled ? "Select a size" : "Add to Cart"}
            </button>
        </div>
    );
};

export default AddCart;