"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Users,
  CalendarCheck,
  Clock3,
  CheckCircle2,
  ClipboardList,
  ArrowRight,
  Mail,
  Briefcase,
  Star,
  FolderOpen,
  Image as ImageIcon,
} from "lucide-react";

interface DashboardData {
  stats: {
    totalContacts: number;
    totalBookings: number;
    totalServices: number;
    totalProjects: number;
    totalTestimonials: number;
    totalGallery: number;
    pending: number;
    confirmed: number;
    progress: number;
    completed: number;
    cancelled: number;
  };
  recentContacts: any[];
  recentBookings: any[];
}

export default function AdminDashboard() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  async function loadDashboard() {
    try {
      const res = await fetch("/api/admin/stats");
      const result = await res.json();

      if (result.success) {
        setData(result);
      }
    } catch (error) {
      console.error(error);
    }

    setLoading(false);
  }

  useEffect(() => {
    loadDashboard();
  }, []);

  if (loading) {
    return (
      <main className="flex items-center justify-center py-32">
        <h1 className="text-3xl font-bold">
          Loading Dashboard...
        </h1>
      </main>
    );
  }

  const cards = [
    {
      title: "Bookings",
      value: data?.stats.totalBookings ?? 0,
      icon: CalendarCheck,
      color: "bg-blue-600",
    },
    {
      title: "Contacts",
      value: data?.stats.totalContacts ?? 0,
      icon: Mail,
      color: "bg-purple-600",
    },
    {
      title: "Services",
      value: data?.stats.totalServices ?? 0,
      icon: Briefcase,
      color: "bg-green-600",
    },
    {
      title: "Projects",
      value: data?.stats.totalProjects ?? 0,
      icon: FolderOpen,
      color: "bg-orange-600",
    },
    {
      title: "Gallery",
      value: data?.stats.totalGallery ?? 0,
      icon: ImageIcon,
      color: "bg-cyan-600",
    },
    {
      title: "Testimonials",
      value: data?.stats.totalTestimonials ?? 0,
      icon: Star,
      color: "bg-pink-600",
    },
    {
      title: "Pending",
      value: data?.stats.pending ?? 0,
      icon: Clock3,
      color: "bg-yellow-500",
    },
    {
      title: "Completed",
      value: data?.stats.completed ?? 0,
      icon: CheckCircle2,
      color: "bg-emerald-600",
    },
  ];

  return (
    <main>
      <div className="max-w-7xl mx-auto">

        {/* Header */}

        <div className="mb-10">

          <h1 className="text-4xl font-bold">
            Dashboard
          </h1>

          <p className="text-gray-500 mt-2">
            Welcome back to the PrimeFinish Services Admin Panel.
          </p>

        </div>

        {/* Statistics */}

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">

          {cards.map((card, index) => {

            const Icon = card.icon;

            return (

              <div
                key={index}
                className="bg-white rounded-3xl p-6 shadow-sm hover:shadow-lg transition"
              >

                <div className="flex justify-between items-center">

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
                    <Icon size={28} />
                  </div>

                </div>

              </div>

            );

          })}

        </div>

        {/* Quick Actions */}

        <div className="grid md:grid-cols-2 xl:grid-cols-5 gap-6 mb-12">

          <Link
            href="/admin/bookings"
            className="bg-blue-600 text-white rounded-3xl p-8 hover:bg-blue-700 transition"
          >

            <ClipboardList size={34} />

            <h2 className="text-2xl font-bold mt-5">
              Bookings
            </h2>

            <p className="mt-2 text-white/80">
              Manage customer bookings.
            </p>

            <ArrowRight className="mt-8" />

          </Link>

          <Link
            href="/admin/contacts"
            className="bg-purple-600 text-white rounded-3xl p-8 hover:bg-purple-700 transition"
          >

            <Users size={34} />

            <h2 className="text-2xl font-bold mt-5">
              Contacts
            </h2>

            <p className="mt-2 text-white/80">
              View website enquiries.
            </p>

            <ArrowRight className="mt-8" />

          </Link>

          <Link
            href="/admin/services"
            className="bg-green-600 text-white rounded-3xl p-8 hover:bg-green-700 transition"
          >

            <Briefcase size={34} />

            <h2 className="text-2xl font-bold mt-5">
              Services
            </h2>

            <p className="mt-2 text-white/80">
              Edit website services.
            </p>

            <ArrowRight className="mt-8" />

          </Link>

          <Link
            href="/admin/projects"
            className="bg-orange-600 text-white rounded-3xl p-8 hover:bg-orange-700 transition"
          >

            <FolderOpen size={34} />

            <h2 className="text-2xl font-bold mt-5">
              Projects
            </h2>

            <p className="mt-2 text-white/80">
              Manage completed projects.
            </p>

            <ArrowRight className="mt-8" />

          </Link>

          <Link
            href="/admin/gallery"
            className="bg-cyan-600 text-white rounded-3xl p-8 hover:bg-cyan-700 transition"
          >

            <ImageIcon size={34} />

            <h2 className="text-2xl font-bold mt-5">
              Gallery
            </h2>

            <p className="mt-2 text-white/80">
              Manage gallery images.
            </p>

            <ArrowRight className="mt-8" />

          </Link>

        </div>

        {/* Recent Activity */}

        <div className="grid lg:grid-cols-2 gap-8">

          {/* Recent Bookings */}

          <div className="bg-white rounded-3xl p-8 shadow-sm">

            <h2 className="text-2xl font-bold mb-6">
              Recent Bookings
            </h2>

            {data?.recentBookings?.length ? (

              <div className="space-y-4">

                {data.recentBookings.map((booking) => (

                  <div
                    key={booking._id}
                    className="border rounded-xl p-4"
                  >

                    <h3 className="font-semibold">
                      {booking.name}
                    </h3>

                    <p className="text-gray-500">
                      {booking.service}
                    </p>

                    <span className="inline-block mt-3 px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-sm">
                      {booking.status}
                    </span>

                  </div>

                ))}

              </div>

            ) : (

              <p>No bookings available.</p>

            )}

          </div>

          {/* Recent Contacts */}

          <div className="bg-white rounded-3xl p-8 shadow-sm">

            <h2 className="text-2xl font-bold mb-6">
              Recent Contacts
            </h2>

            {data?.recentContacts?.length ? (

              <div className="space-y-4">

                {data.recentContacts.map((contact) => (

                  <div
                    key={contact._id}
                    className="border rounded-xl p-4"
                  >

                    <h3 className="font-semibold">
                      {contact.name}
                    </h3>

                    <p className="text-gray-500">
                      {contact.email}
                    </p>

                    <p className="mt-2 text-sm line-clamp-2">
                      {contact.message}
                    </p>

                  </div>

                ))}

              </div>

            ) : (

              <p>No contact requests available.</p>

            )}

          </div>

        </div>

      </div>
    </main>
  );
}