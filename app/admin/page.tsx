"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Briefcase,
  FolderOpen,
  CalendarDays,
  Mail,
  Clock3,
  CheckCircle2,
  Loader2,
  BadgeCheck,
  Ban,
  ArrowRight,
  Settings,
} from "lucide-react";

interface DashboardData {
  stats: {
    totalContacts: number;
    totalBookings: number;
    totalServices: number;
    totalProjects: number;

    pending: number;
    confirmed: number;
    progress: number;
    completed: number;
    cancelled: number;
  };

  recentBookings: any[];
  recentContacts: any[];
}

export default function AdminPage() {
  const [data, setData] =
    useState<DashboardData | null>(null);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    loadDashboard();
  }, []);

  async function loadDashboard() {
    try {
      const res = await fetch(
        "/api/admin/dashboard"
      );

      const result = await res.json();

      if (result.success) {
        setData(result);
      }
    } catch (error) {
      console.error(error);
    }

    setLoading(false);
  }

  if (loading) {
    return (
      <main className="flex justify-center py-32">
        Loading dashboard...
      </main>
    );
  }

  if (!data) {
    return (
      <main className="py-20 text-center">
        Failed to load dashboard.
      </main>
    );
  }

  const cards = [
    {
      title: "Services",
      value: data.stats.totalServices,
      icon: Briefcase,
      color: "bg-blue-600",
      href: "/admin/services",
    },
    {
      title: "Projects",
      value: data.stats.totalProjects,
      icon: FolderOpen,
      color: "bg-green-600",
      href: "/admin/projects",
    },
    {
      title: "Bookings",
      value: data.stats.totalBookings,
      icon: CalendarDays,
      color: "bg-purple-600",
      href: "/admin/bookings",
    },
    {
      title: "Contacts",
      value: data.stats.totalContacts,
      icon: Mail,
      color: "bg-orange-500",
      href: "/admin/contacts",
    },
    {
      title: "Website Settings",
      value: "",
      icon: Settings,
      color: "bg-slate-700",
      href: "/admin/website",
    },
  ];

  const statusCards = [
    {
      label: "Pending",
      value: data.stats.pending,
      color: "bg-yellow-100 text-yellow-700",
      icon: Clock3,
    },
    {
      label: "Confirmed",
      value: data.stats.confirmed,
      color: "bg-green-100 text-green-700",
      icon: BadgeCheck,
    },
    {
      label: "In Progress",
      value: data.stats.progress,
      color: "bg-blue-100 text-blue-700",
      icon: Loader2,
    },
    {
      label: "Completed",
      value: data.stats.completed,
      color: "bg-purple-100 text-purple-700",
      icon: CheckCircle2,
    },
    {
      label: "Cancelled",
      value: data.stats.cancelled,
      color: "bg-red-100 text-red-700",
      icon: Ban,
    },
  ];

  return (
    <main>

      {/* Header */}

      <div className="mb-10">

        <h1 className="text-4xl font-bold">
          Dashboard
        </h1>

        <p className="text-gray-500 mt-2">
          Welcome back. Here's an overview of your
          business.
        </p>

      </div>

      {/* Stats */}

      <div className="grid lg:grid-cols-4 gap-6">

        {cards.map((card) => {

          const Icon = card.icon;

          return (
            <Link
              key={card.title}
              href={card.href}
              className="bg-white rounded-3xl shadow p-6 hover:shadow-xl transition"
            >

              <div className="flex justify-between items-start">

                <div>

                  <p className="text-gray-500">
                    {card.title}
                  </p>

                  <h2 className="text-4xl font-bold mt-3">
                    {card.value}
                  </h2>

                </div>

                <div
                  className={`${card.color} p-4 rounded-2xl text-white`}
                >
                  <Icon size={24} />
                </div>

              </div>

            </Link>
          );

        })}

      </div>

      {/* Booking Status */}

      <div className="mt-12">

        <h2 className="text-2xl font-bold mb-6">
          Booking Status
        </h2>

        <div className="grid lg:grid-cols-5 gap-4">

          {statusCards.map((item) => {

            const Icon = item.icon;

            return (
              <div
                key={item.label}
                className={`rounded-2xl p-5 ${item.color}`}
              >

                <Icon size={24} />

                <h3 className="mt-4 font-semibold">
                  {item.label}
                </h3>

                <p className="text-3xl font-bold mt-2">
                  {item.value}
                </p>

              </div>
            );

          })}

        </div>

      </div>

      {/* Recent Data */}

      <div className="grid lg:grid-cols-2 gap-8 mt-14">

        {/* Recent Bookings */}

        <div className="bg-white rounded-3xl shadow p-6">

          <div className="flex justify-between items-center">

            <h2 className="text-2xl font-bold">
              Recent Bookings
            </h2>

            <Link
              href="/admin/bookings"
              className="text-blue-600 flex items-center gap-2"
            >
              View All
              <ArrowRight size={16} />
            </Link>

          </div>

          <div className="mt-6 space-y-5">

            {data.recentBookings.length === 0 ? (

              <p className="text-gray-500">
                No bookings yet.
              </p>

            ) : (

              data.recentBookings.map((booking) => (

                <div
                  key={booking._id}
                  className="border rounded-xl p-4"
                >

                  <h3 className="font-semibold">
                    {booking.name}
                  </h3>

                  <p className="text-sm text-gray-500">
                    {booking.service}
                  </p>

                  <span className="text-xs mt-2 inline-block bg-gray-100 px-3 py-1 rounded-full">
                    {booking.status}
                  </span>

                </div>

              ))

            )}

          </div>

        </div>

        {/* Recent Contacts */}

        <div className="bg-white rounded-3xl shadow p-6">

          <div className="flex justify-between items-center">

            <h2 className="text-2xl font-bold">
              Recent Contacts
            </h2>

            <Link
              href="/admin/contacts"
              className="text-blue-600 flex items-center gap-2"
            >
              View All
              <ArrowRight size={16} />
            </Link>

          </div>

          <div className="mt-6 space-y-5">

            {data.recentContacts.length === 0 ? (

              <p className="text-gray-500">
                No contacts yet.
              </p>

            ) : (

              data.recentContacts.map((contact) => (

                <div
                  key={contact._id}
                  className="border rounded-xl p-4"
                >

                  <h3 className="font-semibold">
                    {contact.name}
                  </h3>

                  <p className="text-sm text-gray-500">
                    {contact.email}
                  </p>

                </div>

              ))

            )}

          </div>

        </div>

      </div>

    </main>
  );
}