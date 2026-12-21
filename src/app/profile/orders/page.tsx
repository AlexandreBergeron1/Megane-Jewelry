import Link from "next/link";
import Image from "next/image";
import { media as WixMedia } from "@wix/sdk";
import { wixServerClient } from "@/lib/wixServerClient";

export const revalidate = 0;

const dayKey = (value: string) =>
  new Date(value).toLocaleDateString("en-CA", { year: "numeric", month: "2-digit", day: "2-digit" });

const dayLabel = (value: string) =>
  new Date(value).toLocaleDateString("en-CA", { month: "long", day: "numeric" });

const OrdersPage = async () => {
  let orders: any[] = [];
  try {
    const response = await wixServerClient.orders.searchOrders({
      // add the buyer filter here before publishing
      sort: [{ fieldName: "_createdDate", order: "DESC" }],
      cursorPaging: { limit: 50 },
    });
    orders = response.orders ?? [];
  } catch (err) {
    console.error("Orders load failed:", err);
  }

  if (orders.length === 0) {
    return (
      <div className="flex flex-col gap-4">
        <h1 className="text-2xl font-bold">View orders</h1>
        <p className="text-gray-600">You don&apos;t have any orders yet.</p>
        <Link href="/" className="underline hover:text-black w-max">Continue shopping</Link>
      </div>
    );
  }

  // Group orders by day, keeping the newest first
  const groups = new Map<string, { label: string; orders: any[] }>();
  for (const order of orders) {
    const key = dayKey(order._createdDate);
    if (!groups.has(key)) groups.set(key, { label: dayLabel(order._createdDate), orders: [] });
    groups.get(key)!.orders.push(order);
  }

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold">View orders</h1>
        <p className="text-sm text-gray-500">
          {orders.length} {orders.length === 1 ? "order" : "orders"}
        </p>
      </div>

      {[...groups.entries()].map(([key, group]) => (
        <section key={key} className="flex flex-col gap-4">
          <h2 className="text-xl font-semibold">{group.label}</h2>

          {group.orders.map((order) => (
            <Link
              key={order._id}
              href={`/orders/${order._id}`}
              className="flex gap-4 items-center p-4 rounded-md hover:bg-gray-100 border"
            >
              <div className="flex gap-2 shrink-0">
                {(order.lineItems ?? []).slice(0, 3).map((item: any) => (
                  <div key={item._id} className="relative w-[56px] h-[72px]">
                    <Image
                      src={item.image ? WixMedia.getScaledToFillImageUrl(item.image, 56, 72, {}) ?? "/product.png" : "/product.png"}
                      alt={item.productName?.original ?? "Product"}
                      fill
                      sizes="56px"
                      className="object-cover rounded-md"
                    />
                  </div>
                ))}
              </div>

              <div className="flex flex-col gap-1 min-w-0">
                {(order.lineItems ?? []).map((item: any) => (
                  <span key={item._id} className="font-semibold truncate">
                    {item.productName?.original}
                    <span className="font-normal text-gray-500"> × {item.quantity}</span>
                  </span>
                ))}
                <span className="text-sm text-gray-500">Order #{order.number}</span>
                    {order.shippingInfo?.title && (
                    <span className="text-sm text-gray-500">
                     {order.shippingInfo.title.original ?? order.shippingInfo.title}
                    </span>
                    )}
                    {order.shippingInfo?.logistics?.trackingInfo?.trackingNumber && (
                     <span className="text-sm text-gray-500">
                        Tracking: {order.shippingInfo.logistics.trackingInfo.trackingNumber}
                    </span>
                    )}
              </div>

              <div className="ml-auto flex items-center gap-4">
                 <div className="flex flex-col items-end gap-1 text-sm">
                    <span
                    className="text-xs font-medium px-2 py-0.5 rounded-md"
                    style={{
                     backgroundColor: order.fulfillmentStatus === "FULFILLED" ? "#dcfce7" : "#f3f4f6",
                        color: order.fulfillmentStatus === "FULFILLED" ? "#15803d" : "#4b4b4b",
                    }}
                    >
                    {order.fulfillmentStatus === "FULFILLED" ? "Fulfilled" : "Unfulfilled"}
                    </span>
                    <span className="font-semibold">{order.priceSummary?.total?.formattedAmount}</span>
                </div>
                <span className="text-2xl text-gray-400 leading-none">›</span>
                </div>
            </Link>
          ))}
        </section>
      ))}
    </div>
  );
};

export default OrdersPage;