const ShippingPage = () => {
  return (
    <div
      className="mt-24 px-4 pt-8 pb-16 md:px-8 lg:px-16 xl:px-32 2xl:px-64"
      style={{ maxWidth: "1700px", margin: "0 auto" }}
    >
      <h1 className="text-xl font-bold pb-6">Shipping Information</h1>

      <div className="flex flex-col gap-10 text-gray-700 leading-relaxed">
        <section className="flex flex-col gap-3">
          <h2 className="text-lg font-semibold">Tracked Shipping</h2>
          <ul className="flex flex-col gap-2 list-none">
            <li className="flex gap-2">
              <span aria-hidden="true">✦</span>
              <span>Includes tracking and insurance coverage for lost or damaged parcels</span>
            </li>
          </ul>
        </section>

        <section className="flex flex-col gap-3">
          <h2 className="text-lg font-semibold">Free Untracked Lettermail</h2>
          <ul className="flex flex-col gap-2 list-none">
            <li className="flex gap-2">
              <span aria-hidden="true">✦</span>
              <span>Available for Canadian orders only</span>
            </li>
            <li className="flex gap-2">
              <span aria-hidden="true">✦</span>
              <span>Estimated delivery time: 2 to 4 weeks</span>
            </li>
            <li className="flex gap-2">
              <span aria-hidden="true">✦</span>
              <span>No refunds or exchanges will be provided for items lost or damaged in transit</span>
            </li>
            <li className="flex gap-2">
              <span aria-hidden="true">✦</span>
              <span>
                For your peace of mind, we will send you a photo of your letter just before it is mailed as proof of shipment.
              </span>
            </li>
          </ul>
        </section>
      </div>
    </div>
  );
};

export default ShippingPage;