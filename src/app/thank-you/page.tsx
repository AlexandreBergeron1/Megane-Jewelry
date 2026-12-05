import Link from "next/link";

const ThankYouPage = () => {
  return (
    <div
      className="mt-24 px-4 pt-8 pb-16 md:px-8 lg:px-16 xl:px-32 2xl:px-64 flex flex-col items-center text-center gap-6"
      style={{ maxWidth: "1700px", margin: "0 auto" }}
    >
      <h1 className="text-2xl font-bold">Thank you for contacting me!</h1>
      <p className="text-gray-600 max-w-md">
        We appreciate your inquiry. You will receive a confirmation email shortly, and we will let you know once we have responded.
      </p>
      <Link
        href="/"
        className="ring-1 ring-black rounded-2xl px-8 py-2 font-semibold hover:bg-black hover:text-white transition-all"
      >
        Continue shopping
      </Link>
    </div>
  );
};

export default ThankYouPage;