"use client";

import { useState } from "react";
import Link from "next/link";
import { useWixClient } from "@/context/wixContext";

const ForgotPasswordPage = () => {
  const wixClient = useWixClient();
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    try {
      await wixClient.auth.sendPasswordResetEmail(email, window.location.origin + "/login");
      setSent(true);
    } catch (err) {
      console.error("Reset failed:", err);
      setError("Could not send the reset email. Please try again.");
    }
  };

  return (
    <div
      className="mt-24 px-4 pt-8 pb-16 md:px-8 lg:px-16 xl:px-32 2xl:px-64 flex flex-col items-center gap-6"
      style={{ maxWidth: "1700px", margin: "0 auto" }}
    >
      <h1 className="text-2xl font-bold">Reset your password</h1>

      {sent ? (
        <p className="text-green-700">If an account exists for that email, a reset link is on its way.</p>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 w-full max-w-sm">
          <p className="text-gray-600">Enter your email and we will send you a link to reset your password.</p>
          {error && <div className="p-4 bg-red-100 text-red-700 rounded-md">{error}</div>}
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-black"
          />
          <button type="submit" className="ring-1 ring-black rounded-2xl px-8 py-2 font-semibold hover:bg-black hover:text-white transition-all">
            Send reset link
          </button>
        </form>
      )}

      <Link href="/login" className="text-sm underline hover:text-black">Back to login</Link>
    </div>
  );
};

export default ForgotPasswordPage;