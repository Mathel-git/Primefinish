"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Clock,
  ClipboardList,
  Home,
  BedDouble,
  Bath,
  Ruler,
} from "lucide-react";

interface Booking {
  _id: string;
  bookingNumber?: string;

  name: string;
  email: string;
  phone: string;

  service: string;
  address?: string;

  preferredDate?: string;
  preferredTime?: string;

  propertyType?: string;
  bedrooms?: number;
  bathrooms?: number;
  squareMeters?: number;

  notes?: string;

  status: string;

  createdAt: string;
}

export default function BookingDetailsPage() {
  const { id } = useParams();

  const [booking, setBooking] =
    useState<Booking | null>(null);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    loadBooking();
  }, []);

  async function loadBooking() {
    try {
      const res = await fetch(
        `/api/bookings/${id}`
      );

      const data = await res.json();

      if (data.success) {
        setBooking(data.data);
      }
    } catch (err) {
      console.error(err);
    }

    setLoading(false);
  }

  if (loading) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <h1 className="text-3xl font-bold">
          Loading booking...
        </h1>
      </main>
    );
  }

  if (!booking) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <h1 className="text-3xl font-bold">
          Booking not found.
        </h1>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F6F7FB] p-8">

      <div className="max-w-6xl mx-auto">

        <div className="bg-white rounded-3xl shadow p-10">

          <h1 className="text-4xl font-bold mb-2">
            Booking Details
          </h1>

          <p className="text-gray-500 mb-10">
            Booking ID:{" "}
            {booking.bookingNumber ||
              booking._id}
          </p>

          <div className="grid lg:grid-cols-2 gap-10">

            {/* CUSTOMER */}

            <div>

              <h2 className="text-2xl font-bold mb-6">
                Customer Information
              </h2>

              <div className="space-y-5">

                <Info
                  icon={<User />}
                  title="Customer"
                  value={booking.name}
                />

                <Info
                  icon={<Mail />}
                  title="Email"
                  value={booking.email}
                />

                <Info
                  icon={<Phone />}
                  title="Phone"
                  value={booking.phone}
                />

                <Info
                  icon={<MapPin />}
                  title="Address"
                  value={
                    booking.address || "-"
                  }
                />

              </div>

            </div>

            {/* BOOKING */}

            <div>

              <h2 className="text-2xl font-bold mb-6">
                Booking Information
              </h2>

              <div className="space-y-5">

                <Info
                  icon={<ClipboardList />}
                  title="Service"
                  value={booking.service}
                />

                <Info
                  icon={<Calendar />}
                  title="Preferred Date"
                  value={
                    booking.preferredDate
                      ? new Date(
                          booking.preferredDate
                        ).toLocaleDateString()
                      : "-"
                  }
                />

                <Info
                  icon={<Clock />}
                  title="Preferred Time"
                  value={
                    booking.preferredTime ||
                    "-"
                  }
                />

                <Info
                  icon={<Calendar />}
                  title="Status"
                  value={booking.status}
                />

              </div>

            </div>

          </div>

          {/* PROPERTY */}

          <div className="mt-12">

            <h2 className="text-2xl font-bold mb-6">
              Property Information
            </h2>

            <div className="grid md:grid-cols-2 gap-6">

              <Info
                icon={<Home />}
                title="Property Type"
                value={
                  booking.propertyType ||
                  "Not specified"
                }
              />

              <Info
                icon={<Ruler />}
                title="Approximate Size"
                value={
                  booking.squareMeters
                    ? `${booking.squareMeters} m²`
                    : "Not specified"
                }
              />

              <Info
                icon={<BedDouble />}
                title="Bedrooms"
                value={String(
                  booking.bedrooms ?? 0
                )}
              />

              <Info
                icon={<Bath />}
                title="Bathrooms"
                value={String(
                  booking.bathrooms ?? 0
                )}
              />

            </div>

          </div>

          {/* NOTES */}

          <div className="mt-12">

            <h2 className="text-2xl font-bold mb-4">
              Customer Message
            </h2>

            <div className="bg-gray-100 rounded-2xl p-6 leading-7 whitespace-pre-wrap">

              {booking.notes?.trim()
                ? booking.notes
                : "No message provided."}

            </div>

          </div>

        </div>

      </div>

    </main>
  );
}

function Info({
  icon,
  title,
  value,
}: {
  icon: React.ReactNode;
  title: string;
  value: string;
}) {
  return (
    <div className="flex gap-4 items-start">

      <div className="bg-blue-100 text-blue-700 p-3 rounded-xl">
        {icon}
      </div>

      <div>

        <p className="text-sm text-gray-500">
          {title}
        </p>

        <p className="font-semibold break-words">
          {value}
        </p>

      </div>

    </div>
  );
}