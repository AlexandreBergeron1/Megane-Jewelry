"use client";

import { useSearchParams } from "next/navigation";
import Link from "next/link";

const SuccessPage = () => {
    const searchParams = useSearchParams();
    const orderId = searchParams.get("orderId");

    return (
        <div
            className="mt-24 px-4 pt-16 pb-32 md:px-8 lg:px-16 xl:px-32 2xl:px-64 flex flex-col items-center text-center gap-6"
            style={{ maxWidth: "1700px", margin: "0 auto" }}
        >
            <h1 className="text-2xl font-bold">Thank you for your order!</h1>
            {orderId && <p className="text-gray-600">Order number: {orderId}</p>}
            <p className="text-gray-600 max-w-md">
                We appreciate your purchase. You will receive an invoice and confirmation email shortly, and we will let you know once your order has been shipped.
            </p>
            <div className="flex items-center text-center gap-6">
                <Link href="/" className="ring-1 ring-black rounded-2xl px-8 py-2 font-semibold hover:bg-black hover:text-white transition-all">
                    Continue shopping
             </Link>
                <Link href={`/orders/${orderId}`} className="ring-1 ring-black rounded-2xl px-8 py-2 font-semibold hover:bg-black hover:text-white transition-all">
                    Go to order page
             </Link>
            </div>
        </div>
    );
};

export default SuccessPage;