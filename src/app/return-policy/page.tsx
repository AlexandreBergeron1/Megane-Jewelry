import Link from "next/link";

const ReturnPolicyPage = () => {
  return (
    <main
      className="mt-24 px-4 pt-8 pb-16 md:px-8 lg:px-16 xl:px-32 2xl:px-64"
      style={{ maxWidth: "1700px", margin: "0 auto" }}
    >
      <h1 className="text-xl font-bold pb-6">Return Policy</h1>

      <div className="flex flex-col gap-4 text-gray-700 leading-relaxed">
        <p>Please note that orders cannot be cancelled, and all sales are final.</p>
        <p>
          Before placing an order, we recommend reviewing the product description
          thoroughly, paying particular attention to the dimensions, sizing, and
          materials listed.
        </p>
        <p>
          As each piece is handmade, slight variations are natural and contribute
          to the individuality of every item.
        </p>
        <p>
          To request assistance, please email{" "}
          <Link
            href="mailto:megane.jewelry@gmail.com"
            className="underline hover:text-black"
          >
            megane.jewelry@gmail.com
          </Link>
        </p>
        <p>Thank you for your understanding.</p>
      </div>
    </main>
  );
};

export default ReturnPolicyPage;