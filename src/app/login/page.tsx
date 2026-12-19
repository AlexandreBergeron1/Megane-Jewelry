"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";
import { useWixClient } from "@/context/wixContext";

const LoginPage = () => {
  const wixClient = useWixClient();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    console.log("wixClient.auth methods:", Object.keys(wixClient.auth));

    try {
      const result = await wixClient.auth.login({ email, password });
      

      if (result.loginState === "SUCCESS" && result.data?.sessionToken) {
        const tokens = await wixClient.auth.processLoginCallback?.(result.data.sessionToken);
        if (tokens?.refreshToken) {
          Cookies.set("refreshToken", JSON.stringify(tokens.refreshToken), { expires: 30 });
        }
        router.push("/profile");
      } else {
        setError("Incorrect email or password.");
      }
    } catch (err) {
      console.error("Login failed:", err);
      setError("Could not log in. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="mt-24 px-4 pt-8 pb-16 md:px-8 lg:px-16 xl:px-32 2xl:px-64 flex flex-col items-center gap-6"
      style={{ maxWidth: "1700px", margin: "0 auto" }}
    >
      <h1 className="text-2xl font-bold">Log in</h1>

      {error && <div className="p-4 bg-red-100 text-red-700 rounded-md w-full max-w-sm">{error}</div>}

      <form onSubmit={handleLogin} className="flex flex-col gap-4 w-full max-w-sm">
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-black"
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          className="border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-black"
        />
        <button
          type="submit"
          disabled={loading}
          className="ring-1 ring-black rounded-2xl px-8 py-2 font-semibold hover:bg-black hover:text-white transition-all disabled:opacity-50"
        >
          {loading ? "Logging in..." : "Log in"}
        </button>
      </form>

      <div className="flex flex-col items-center gap-2 text-sm">
        <Link href="/forgot-password" className="underline hover:text-black">
          Forgot password?
        </Link>
        <p className="text-gray-500">
          New here?{" "}
          <Link href="/register" className="underline hover:text-black">
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;