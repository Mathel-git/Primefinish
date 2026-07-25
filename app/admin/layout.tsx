"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Briefcase,
  FolderOpen,
  Calendar,
  MessageSquare,
  Mail,
  Image,
  Globe,
  LogOut,
} from "lucide-react";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();

  async function logout() {
    await fetch("/api/auth/logout", {
      method: "POST",
    });

    router.push("/admin/login");
    router.refresh();
  }

const links = [
  {
    href: "/admin",
    label: "Dashboard",
    icon: LayoutDashboard,
  },
  {
    href: "/admin/services",
    label: "Services",
    icon: Briefcase,
  },
  {
    href: "/admin/projects",
    label: "Projects",
    icon: FolderOpen,
  },
  {
    href: "/admin/gallery",
    label: "Gallery",
    icon: Image,
  },
  {
    href: "/admin/bookings",
    label: "Bookings",
    icon: Calendar,
  },
  {
    href: "/admin/testimonials",
    label: "Testimonials",
    icon: MessageSquare,
  },
  {
    href: "/admin/contacts",
    label: "Contacts",
    icon: Mail,
  },
  {
    href: "/admin/website",
    label: "Website Settings",
    icon: Globe,
  },
];


  return (
    <div className="min-h-screen flex bg-gradient-to-br from-white via-sky-50 to-sky-100">

      {/* Sidebar */}
      <aside className="w-72 bg-[#1C1C1C] text-white flex flex-col">

        <div className="p-8 border-b border-gray-700">
          <h1 className="text-2xl font-bold">
            PrimeFinish
          </h1>

          <p className="text-sm text-gray-400 mt-1">
            Admin Dashboard
          </p>
        </div>

        <nav className="flex-1 p-6 space-y-2">

          {links.map((item) => {
            const Icon = item.icon;

            const active =
              pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 rounded-xl px-4 py-3 transition ${
                  active
                    ? "bg-blue-600"
                    : "hover:bg-gray-800"
                }`}
              >
                <Icon size={18} />
                {item.label}
              </Link>
            );
          })}

        </nav>

        <div className="p-6 border-t border-gray-700">

          <button
            onClick={logout}
            className="w-full flex items-center justify-center gap-2 rounded-xl bg-red-600 hover:bg-red-700 py-3"
          >
            <LogOut size={18} />
            Logout
          </button>

        </div>

      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-auto">
        {children}
      </main>

    </div>
  );
}