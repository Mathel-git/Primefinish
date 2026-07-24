"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Search,
  Eye,
  Trash2,
} from "lucide-react";

interface Booking {
  _id: string;
  bookingNumber?: string;
  name: string;
  email: string;
  phone: string;
  service: string;
  address: string;
  preferredDate: string;
  preferredTime?: string;
  notes: string;
  status: string;
  createdAt: string;
}

export default function BookingPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [filtered, setFiltered] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  async function loadBookings() {
    try {
      const res = await fetch("/api/bookings");
      const data = await res.json();

      if (data.success) {
        setBookings(data.data);
        setFiltered(data.data);
      }
    } catch (err) {
      console.error(err);
    }

    setLoading(false);
  }

  useEffect(() => {
    loadBookings();
  }, []);

  useEffect(() => {
    const value = search.toLowerCase();

    setFiltered(
      bookings.filter(
        (booking) =>
          booking.name.toLowerCase().includes(value) ||
          booking.email.toLowerCase().includes(value) ||
          booking.phone.toLowerCase().includes(value) ||
          booking.service.toLowerCase().includes(value)
      )
    );
  }, [search, bookings]);

  async function updateStatus(
    id: string,
    status: string
  ) {
    try {
      await fetch(`/api/bookings/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status }),
      });

      loadBookings();
    } catch (err) {
      console.error(err);
    }
  }

  async function deleteBooking(id: string) {
    if (!confirm("Delete this booking?")) return;

    try {
      await fetch(`/api/bookings/${id}`, {
        method: "DELETE",
      });

      loadBookings();
    } catch (err) {
      console.error(err);
    }
  }

  function badge(status: string) {
    switch (status) {
      case "Confirmed":
        return "bg-green-100 text-green-700";

      case "In Progress":
        return "bg-blue-100 text-blue-700";

      case "Completed":
        return "bg-purple-100 text-purple-700";

      case "Cancelled":
        return "bg-red-100 text-red-700";

      default:
        return "bg-yellow-100 text-yellow-700";
    }
  }

  return (
    <main>

      <div className="max-w-7xl mx-auto">

        <h1 className="text-4xl font-bold mb-2">
          Booking Management
        </h1>

        <p className="text-gray-500 mb-8">
          Manage all customer bookings.
        </p>

        {/* Search */}

        <div className="relative mb-8">

          <Search
            className="absolute left-5 top-4 text-gray-400"
            size={20}
          />

          <input
            className="w-full rounded-2xl border bg-white py-4 pl-14 pr-5 outline-none"
            placeholder="Search bookings..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
          />

        </div>

        {/* Table */}

        <div className="bg-white rounded-3xl shadow overflow-hidden">

          <table className="w-full">

            <thead className="bg-[#1C1C1C] text-white">

              <tr>

                <th className="p-5 text-left">
                  Customer
                </th>

                <th className="p-5 text-left">
                  Service
                </th>

                <th className="p-5 text-left">
                  Date
                </th>

                <th className="p-5 text-left">
                  Status
                </th>

                <th className="p-5 text-center">
                  Actions
                </th>

              </tr>

            </thead>

            <tbody>

              {loading ? (

                <tr>

                  <td
                    colSpan={5}
                    className="text-center p-10"
                  >
                    Loading...
                  </td>

                </tr>

              ) : filtered.length === 0 ? (

                <tr>

                  <td
                    colSpan={5}
                    className="text-center p-10"
                  >
                    No bookings found.
                  </td>

                </tr>

              ) : (

                filtered.map((booking) => (

                  <tr
                    key={booking._id}
                    className="border-t hover:bg-gray-50"
                  >

                    <td className="p-5">

                      <Link
                        href={`/admin/bookings/${booking._id}`}
                        className="font-semibold text-blue-600 hover:underline"
                      >
                        {booking.name}
                      </Link>

                      <div className="text-sm text-gray-500">
                        {booking.email}
                      </div>

                    </td>

                    <td className="p-5">
                      {booking.service}
                    </td>

                    <td className="p-5">
                      {booking.preferredDate
                        ? new Date(
                            booking.preferredDate
                          ).toLocaleDateString()
                        : "-"}
                    </td>

                    <td className="p-5">

                      <select
                        value={booking.status}
                        onChange={(e) =>
                          updateStatus(
                            booking._id,
                            e.target.value
                          )
                        }
                        className={`rounded-full px-4 py-2 text-sm border-none outline-none ${badge(
                          booking.status
                        )}`}
                      >
                        <option>Pending</option>
                        <option>Confirmed</option>
                        <option>In Progress</option>
                        <option>Completed</option>
                        <option>Cancelled</option>
                      </select>

                    </td>

                    <td className="p-5">

                      <div className="flex justify-center gap-3">

                        <Link
                          href={`/admin/bookings/${booking._id}`}
                          className="bg-blue-100 hover:bg-blue-200 p-2 rounded-lg"
                          title="View Booking"
                        >
                          <Eye size={18} />
                        </Link>

                        <button
                          onClick={() =>
                            deleteBooking(booking._id)
                          }
                          className="bg-red-100 hover:bg-red-200 p-2 rounded-lg"
                          title="Delete Booking"
                        >
                          <Trash2 size={18} />
                        </button>

                      </div>

                    </td>

                  </tr>

                ))

              )}

            </tbody>

          </table>

        </div>

      </div>

    </main>
  );
}