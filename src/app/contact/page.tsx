"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { GoogleReCaptchaProvider, useGoogleReCaptcha } from "react-google-recaptcha-v3";

const ContactForm = () => {
  const { executeRecaptcha } = useGoogleReCaptcha();
  const router = useRouter();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    requestType: "general",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!executeRecaptcha) {
      setError("Security check is still loading. Please try again in a moment.");
      return;
    }

    setLoading(true);

    try {
      const token = await executeRecaptcha("submit_form");

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, recaptchaToken: token }),
      });

      if (response.ok) {
        router.push("/thank-you");
      } else {
        setError("Failed to send message. Please try again.");
      }
    } catch (err) {
      console.error("Error submitting form:", err);
      setError("An error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-24 px-4 pt-8 pb-16 md:px-8 lg:px-16 xl:px-32 2xl:px-64" style={{ maxWidth: "1700px", margin: "0 auto" }}>
      <h1 className="text-2xl pb-2 font-bold">Contact</h1>
      <p className="text-gray-600 pb-8">Have questions or want to learn more about our jewelry? Reach out to me by filling the form below!</p>

      {error && (
        <div className="mb-6 p-4 bg-red-100 text-red-700 rounded-md">{error}</div>
      )}

      <form onSubmit={handleSubmit} className="max-w-2xl">
        <div className="flex flex-col gap-2 mb-6">
          <label htmlFor="name" className="font-medium text-sm hidden">Name</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="ring-1 ring-gray-300 rounded-md bg-white px-4 py-2 focus:outline-none focus:ring-2 focus:ring-black"
            placeholder="Name"
          />
        </div>

        <div className="flex flex-col gap-2 mb-6">
          <label htmlFor="email" className="font-medium text-sm hidden">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="ring-1 ring-gray-300 rounded-md bg-white px-4 py-2 focus:outline-none focus:ring-2 focus:ring-black"
            placeholder="Email"
          />
        </div>

        <div className="flex flex-col gap-2 mb-6">
          <label htmlFor="requestType" className="font-medium text-sm hidden">Type of Request</label>
          <select
            id="requestType"
            name="requestType"
            value={formData.requestType}
            onChange={handleChange}
            className="ring-1 ring-gray-300 rounded-md bg-white px-4 py-2 focus:outline-none focus:ring-2 focus:ring-black"
          >
            <option value="general">General Inquiry</option>
            <option value="order">Order Related</option>
            <option value="custom">Custom Order</option>
            <option value="return">Return/Exchange</option>
            <option value="other">Other</option>
          </select>
        </div>

        <div className="flex flex-col gap-2 mb-6">
          <label htmlFor="message" className="font-medium text-sm hidden">Message</label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
            rows={5}
            className="ring-1 ring-gray-300 rounded-md bg-white px-4 py-2 focus:outline-none focus:ring-2 focus:ring-black resize-none"
            placeholder="Your message here..."
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full md:w-auto ring-1 ring-black text-md font-semibold text-black py-2 px-8 rounded-2xl hover:bg-black hover:text-white transition-all ease duration-250 disabled:opacity-50"
        >
          {loading ? "Sending..." : "Send Message"}
        </button>
      </form>
    </div>
  );
};

const ContactPage = () => (
  <GoogleReCaptchaProvider reCaptchaKey={process.env.NEXT_PUBLIC_RECAPTCHA_KEY!}>
    <ContactForm />
  </GoogleReCaptchaProvider>
);

export default ContactPage;