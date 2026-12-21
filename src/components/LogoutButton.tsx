"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";
import { useWixClient } from "@/context/wixContext";

const LogoutButton = () => {
  const wixClient = useWixClient();
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleLogout = async () => {
    setLoading(true);
    Cookies.remove("refreshToken");
    const { logoutUrl } = await wixClient.auth.logout(window.location.href);
    router.push(logoutUrl);
  };

  return (
    <button onClick={handleLogout} disabled={loading} className="text-left hover:text-black text-gray-600 disabled:opacity-50">
      {loading ? "Logging out..." : "Log out"}
    </button>
  );
};

export default LogoutButton;