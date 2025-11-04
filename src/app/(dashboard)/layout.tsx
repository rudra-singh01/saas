"use client";
import React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Home, Users, CreditCard, IndianRupeeIcon, Power } from "lucide-react";

function SidebarItem({
  href,
  label,
  icon,
}: {
  href: string;
  label: string;
  icon: React.ReactNode;
}) {
  const pathname = usePathname();
  const active = pathname === href;

  return (
    <Link
      href={href}
      className={`flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors ${
        active
          ? "bg-indigo-100 text-indigo-700 font-medium"
          : "text-gray-600 hover:bg-gray-100"
      }`}
    >
      <span className="text-base">{icon}</span>
      {label}
    </Link>
  );
}

export default function DashboardLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const router = useRouter();

  const handleLogout = async () => {
    try {
      const res = await fetch("/api/auth/logout", { method: "POST" });

      // If logout succeeded on the server, navigate client-side to /login.
      if (res.ok) {
        router.push("/login");
      } else {
        console.error("Logout failed", await res.text());
      }
    } catch (err) {
      console.error("Logout error", err);
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-50 text-gray-900">
      {/* Sidebar */}
      <aside className="hidden md:flex w-60 border-r border-gray-200 bg-white p-4 shadow-sm flex-col justify-between">
        <div>
          <div className="mb-6 px-2 text-lg font-bold text-indigo-700">
            FitTrack
          </div>
          <nav className="space-y-1">
            <SidebarItem
              href="/dashboard"
              label="Dashboard"
              icon={<Home className="h-4 w-4" />}
            />
            <SidebarItem
              href="/members"
              label="Members"
              icon={<Users className="h-4 w-4" />}
            />
            <SidebarItem
              href="/membership-plans"
              label="Membership Plans"
              icon={<CreditCard className="h-4 w-4" />}
            />
            <SidebarItem
              href="/fee-status"
              label="Fees Status"
              icon={<IndianRupeeIcon className="h-4 w-4" />}
            />
          </nav>
        </div>

        {/* Logout Button */}
        <button
          onClick={handleLogout}
          className="flex items-center justify-center gap-2 w-full py-2 mt-4 bg-red-600 text-white font-medium rounded-full hover:bg-red-700 transition-colors"
        >
          <Power className="h-4 w-4" />
          Logout
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-6 bg-white overflow-y-auto">{children}</main>
    </div>
  );
}
