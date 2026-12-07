"use client"
import { useState } from "react";
import Link from "next/link";

const FAQ_ITEMS = [
  {
    title: "What are your shipping times?",
    content: (
      <>
        I usually ship in 2 business days. For more information, visit the{" "}
        <Link href="/shipping" className="underline hover:text-black">Shipping page</Link>.
      </>
    ),
  },
  {
    title: "What is your return policy?",
    content: (
      <>
        Please find all the information on the{" "}
        <Link href="/return-policy" className="underline hover:text-black">Return policy page</Link>.
      </>
    ),
  },
  {
    title: "Do you offer international shipping?",
    content: (
      <>
        Yes, we ship to most countries worldwide. Shipping costs and delivery times vary by location.
        Check your{" "}
        <Link href="/cart" className="underline hover:text-black">cart</Link>{" "}
        for exact rates.
      </>
    ),
  },
  {
    title: "How do I care for my purchase?",
    content: (
      <>
        Care instructions vary by product. Please refer to the care tag on your item or{" "}
        <Link href="/contact" className="underline hover:text-black">contact us</Link>{" "}
        for specific guidance on maintenance and cleaning.
      </>
    ),
  },
  {
    title: "Can I modify or cancel my order?",
    content: <>Orders cannot be modified or cancelled.</>,
  },
  {
    title: "Can you make me a custom order?",
    content: (
      <>
        Megane occasionally accepts custom orders, depending on her availability and the nature of the request.
        If you have an idea in mind, feel free to email{" "}
        <a href="mailto:megane.jewelry@gmail.com" className="underline hover:text-black">
          megane.jewelry@gmail.com
        </a>{" "}
        with a description of what you&apos;re looking for. She will let you know if it&apos;s something she can accommodate!
      </>
    ),
  },
  {
    title: "Can you make a gold-toned version of this jewelry?",
    content: <>No, unfortunately not at this moment.</>,
  },
];

const FaqAccordion = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const chevronOpen = (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="black" className="w-4 h-4">
      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
    </svg>
  );

  const chevronClosed = (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="black" className="w-4 h-4">
      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 15.75l7.5-7.5 7.5 7.5" />
    </svg>
  );

  return (
    <div className="w-full mx-auto mt-8">
      {FAQ_ITEMS.map((item, index) => (
        <div key={index} className="border-b border-gray-300 py-4">
          <button
            onClick={() => toggle(index)}
            className="w-full flex justify-between items-center text-left hover:text-gray-600 transition"
          >
            <h2 className="font-medium text-lg">{item.title}</h2>
            <span>{openIndex === index ? chevronOpen : chevronClosed}</span>
          </button>

          {openIndex === index && (
            <div className="mt-4 text-md text-black">
              {item.content}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

const FaqPage = () => {
  return (
    <div className="mt-24 px-4 pt-8 pb-16 md:px-8 lg:px-16 xl:px-32 2xl:px-64" style={{ maxWidth: "1700px", margin: "0 auto" }}>
      <h1 className="text-2xl pb-2">Frequently Asked Questions</h1>
      <p className="text-black pb-8">Find answers to common questions about our products and services.</p>
      <FaqAccordion />
    </div>
  );
};

export default FaqPage;