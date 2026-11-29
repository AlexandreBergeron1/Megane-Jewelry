"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useWixClient } from "@/context/wixContext";

const RegisterPage = () => {
  const wixClient = useWixClient();
  const router = useRouter();
  const [form, setForm] = useState({ firstName: "", lastName: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      await wixClient.auth.register({
        email: form.email,
        password: form.password,
        profile: { nickname: `${form.firstName} ${form.lastName}`.trim() },
      });
      router.push("/login");
    } catch (err) {
      console.error("Registration failed:", err);
      setError("Could not create your account. Check your details and try again.");
    } finally {
      setLoading(false);
    }
  };

  const fieldClass = "border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-black";

  return (
    <div
      className="mt-24 px-4 pt-8 pb-16 md:px-8 lg:px-16 xl:px-32 2xl:px-64 flex flex-col items-center gap-6"
      style={{ maxWidth: "1700px", margin: "0 auto" }}
    >
      <h1 className="text-2xl font-bold">Create an account</h1>

      {error && <div className="p-4 bg-red-100 text-red-700 rounded-md w-full max-w-sm">{error}</div>}

      <form onSubmit={handleRegister} className="flex flex-col gap-4 w-full max-w-sm">
        <input name="firstName" placeholder="First name" value={form.firstName} onChange={handleChange} required className={fieldClass} />
        <input name="lastName" placeholder="Last name" value={form.lastName} onChange={handleChange} required className={fieldClass} />
        <input name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} required className={fieldClass} />
        <input name="password" type="password" placeholder="Password" value={form.password} onChange={handleChange} required minLength={8} className={fieldClass} />
        <button type="submit" disabled={loading} className="ring-1 ring-black rounded-2xl px-8 py-2 font-semibold hover:bg-black hover:text-white transition-all disabled:opacity-50">
          {loading ? "Creating account..." : "Create account"}
        </button>
      </form>

      <p className="text-sm text-gray-500">
        Already have an account?{" "}
        <Link href="/login" className="underline hover:text-black">Log in</Link>
      </p>
    </div>
  );
};

export default RegisterPage;