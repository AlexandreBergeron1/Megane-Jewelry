"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import LogoutButton from "@/components/LogoutButton";

const MENU = [
  { href: "/profile/orders", label: "View orders" },
  { href: "/profile/details", label: "Personal details" },
  { href: "/profile/password", label: "Change password" },
  { href: "/profile/payments", label: "Payment methods" },
];

export default function ProfileLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div
      className="mt-24 px-4 pt-8 pb-16 md:px-8 lg:px-16 xl:px-32 2xl:px-64 flex flex-col md:flex-row gap-10"
      style={{ maxWidth: "1700px", margin: "0 auto" }}
    >
      <aside className="w-full md:w-60 shrink-0">
        <nav className="flex flex-col rounded-md border border-gray-300 overflow-hidden">
        {MENU.map((item) => {
          const active = pathname.startsWith(item.href);
          return (
             <Link
              key={item.href}
              href={item.href}
              className={`px-3 py-2 text-sm transition-colors ${
                active
                  ? "bg-gray-100 font-semibold text-black"
                  : "text-gray-600 hover:bg-gray-50 hover:text-black"
              }`}
            >
              {item.label}
             </Link>
           );
         })}
         <div className="px-3 py-2 text-sm">
            <LogoutButton />
         </div>
        </nav>
      </aside>

      <section className="flex-1 min-w-0">{children}</section>
    </div>
  );
}