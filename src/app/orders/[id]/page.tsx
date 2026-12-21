import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { media as WixMedia } from "@wix/sdk";
import { wixServerClient } from "@/lib/wixServerClient";

const Row = ({ label, value }: { label: string; value?: string }) =>
  value ? (
    <div className="flex justify-between text-sm">
      <span className="text-black">{label}</span>
      <span>{value}</span>
    </div>
  ) : null;

const formatAddress = (address: any): string[] => {
  if (!address) return [];
  const province = address.subdivision?.split("-").pop(); // "CA-QC" -> "QC"
  return [
    [address.addressLine1, address.addressLine2].filter(Boolean).join(", "),
    [address.city, province, address.postalCode].filter(Boolean).join(", "),
  ].filter(Boolean);
};

const OrderPage = async ({ params }: { params: { id: string } }) => {
  const id = params.id;

  let order: any;
  try {
    order = await wixServerClient.orders.getOrder(id);
  } catch (err) {
    notFound();
  }

  const contact = order.billingInfo?.contactDetails;
  const buyerName = [contact?.firstName, contact?.lastName].filter(Boolean).join(" ");
  const email = order.buyerInfo?.email;
  const address = order.recipientInfo?.address ?? order.billingInfo?.address;
  const addressLines = formatAddress(address);
  const isPaid = order.paymentStatus === "PAID";
  const isFulfilled = order.fulfillmentStatus === "FULFILLED";
  const placedDate = order._createdDate
    ? new Date(order._createdDate).toLocaleDateString("en-CA", { year: "numeric", month: "long", day: "numeric" })
    : undefined;
  const deliveryTime = order.shippingInfo?.logistics?.deliveryTime;
  const trackingNumber = order.shippingInfo?.logistics?.trackingInfo?.trackingNumber;
  const shippingMethod = order.shippingInfo?.title?.original ?? order.shippingInfo?.title;
  const summary = order.priceSummary;

  return (
    <div
      className="mt-24 px-4 pt-8 pb-16 md:px-8 lg:px-16 xl:px-32 2xl:px-64 flex flex-col gap-8"
      style={{ maxWidth: "1700px", margin: "0 auto" }}
    >
      <Link href="/profile/orders" className="underline hover:text-black w-max">{`<`} Back to orders page</Link>

      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-start gap-4 flex-wrap">
          <h1 className="text-2xl font-bold">Order #{order.number ?? id}</h1>
          <div className="flex items-center gap-2">
            <span
              className="text-sm font-medium px-3 py-1 rounded-md"
              style={{
                backgroundColor: isPaid ? "#dcfce7" : "#fee2e2",
                color: isPaid ? "#15803d" : "#b91c1c",
              }}
            >
              {isPaid ? "Paid" : "Unpaid"}
            </span>
            <span
              className="text-sm font-medium px-3 py-1 rounded-md"
              style={{
                backgroundColor: isFulfilled ? "#dcfce7" : "#f3f4f6",
                color: isFulfilled ? "#15803d" : "#4b4b4b",
              }}
            >
              {isFulfilled ? "Fulfilled" : "Unfulfilled"}
            </span>
          </div>
        </div>

        {(placedDate || deliveryTime) && (
          <p className="text-black text-sm">
            {placedDate && (
              <>Placed on <span className="font-semibold">{placedDate}</span></>
            )}
            {placedDate && deliveryTime && "   •   "}
            {deliveryTime && (
              <>Estimated delivery: <span className="font-semibold">{deliveryTime}</span></>
            )}
          </p>
        )}

        <div className="flex flex-col text-sm text-black mt-2 px-6 py-4 bg-gray-100 rounded-md">
          {buyerName && <p><span className="font-semibold">Name:</span> {buyerName}</p>}
          {email && <p><span className="font-semibold">Email:</span> {email}</p>}
          {addressLines.length > 0 && (
            <div>
              <p className="font-semibold">Delivery address:</p>
              {addressLines.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          )}
          {address?.countryFullname && (<p><span className="font-semibold">Country:</span> {address.countryFullname}</p>)}

          <hr className="my-3 border-gray-300" />

          {shippingMethod && <p><span className="font-semibold">Shipping:</span> {shippingMethod}</p>}
          {trackingNumber && <p><span className="font-semibold">Tracking number:</span> {trackingNumber}</p>}
        </div>
      </div>

      <div className="flex flex-col gap-6">
        {(order.lineItems ?? []).map((item: any) => (
          <div key={item._id} className="flex gap-4 border-b pb-4">
            <div className="relative w-[72px] h-[96px] shrink-0">
              <Image
                src={item.image ? WixMedia.getScaledToFillImageUrl(item.image, 72, 96, {}) ?? "/product.png" : "/product.png"}
                alt={item.productName?.original ?? "Product"}
                fill
                sizes="72px"
                className="object-cover rounded-md"
              />
            </div>

            <div className="flex justify-between w-full">
              <div className="flex flex-col gap-1">
                <span className="font-semibold">{item.productName?.original}</span>
                <span className="text-sm text-gray-500">Qty. {item.quantity}</span>
              </div>
              <span className="text-gray-700">{item.fullPrice?.formattedAmount}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-end">
        <div className="flex flex-col gap-2 pt-4 w-1/2">
          <Row label="Subtotal" value={summary?.subtotal?.formattedAmount} />
          <Row label="Shipping" value={summary?.shipping?.formattedAmount} />
          <Row label="Taxes" value={summary?.tax?.formattedAmount} />
          <div className="flex justify-between pt-2">
            <span className="font-semibold">Total (taxes included)</span>
            <span className="font-semibold">{summary?.total?.formattedAmount}</span>
          </div>
        </div>
      </div>

      <div className="text-sm text-gray-600 pt-4">
      Need help, or something on this order isn&apos;t right?{" "}
       <Link href="/contact" className="underline hover:text-black">
         Contact us
        </Link>
        .
      </div>
    </div>
  );
};

export default OrderPage;