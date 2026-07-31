"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function BookingForm() {
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    address: "",
    preferredDate: "",
    preferredTime: "",
    propertyType: "",
    bedrooms: "",
    bathrooms: "",
    squareMeters: "",
    notes: "",
  });

  function updateField(key: string, value: any) {
    setForm((prev) => ({
      ...prev,
      [key]: value,
    }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    setLoading(true);

    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...form,
          bedrooms: Number(form.bedrooms) || 0,
          bathrooms: Number(form.bathrooms) || 0,
          squareMeters: Number(form.squareMeters) || 0,
        }),
      });

      const data = await res.json();

      if (!data.success) {
        throw new Error(data.error);
      }

      alert("Booking submitted successfully.");

      setForm({
        name: "",
        email: "",
        phone: "",
        service: "",
        address: "",
        preferredDate: "",
        preferredTime: "",
        propertyType: "",
        bedrooms: "",
        bathrooms: "",
        squareMeters: "",
        notes: "",
      });
    } catch (err: any) {
      alert(err.message || "Something went wrong.");
    }

    setLoading(false);
  }

  return (
    <section className="py-16 md:py-20 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-20">

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto"
        >
          -<h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#081120] leading-tight">
            Book Our Cleaning Service
          </h2>

          <p className="mt-5 text-gray-600 text-base md:text-lg leading-7 max-w-2xl mx-auto">
            Tell us about your cleaning requirements and our team will
            contact you shortly with a free quotation.
          </p>

        </motion.div>

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-10 md:mt-16 bg-white rounded-3xl shadow-xl border border-gray-100 p-5 md:p-8 space-y-6"
        >

          {/* Personal Information */}

          <div className="grid md:grid-cols-2 gap-5 md:gap-6">

            <input
              required
              placeholder="Full Name"
              value={form.name}
              onChange={(e) =>
                updateField("name", e.target.value)
              }
              className="w-full border rounded-xl p-4 text-base focus:outline-none focus:ring-2 focus:ring-[#B08D57] focus:border-[#B08D57] transition"
            />

            <input
              required
              type="email"
              placeholder="Email Address"
              value={form.email}
              onChange={(e) =>
                updateField("email", e.target.value)
              }
              className="w-full border rounded-xl p-4 text-base focus:outline-none focus:ring-2 focus:ring-[#B08D57] focus:border-[#B08D57] transition"
            />

          </div>

          <div className="grid md:grid-cols-2 gap-6">

            <input
              required
              placeholder="Phone Number"
              value={form.phone}
              onChange={(e) =>
                updateField("phone", e.target.value)
              }
              className="w-full border rounded-xl p-4 text-base focus:outline-none focus:ring-2 focus:ring-[#B08D57] focus:border-[#B08D57] transition"
            />

            <select
              required
              value={form.service}
              onChange={(e) =>
                updateField("service", e.target.value)
              }
              className="w-full border rounded-xl p-4 text-base focus:outline-none focus:ring-2 focus:ring-[#B08D57] focus:border-[#B08D57] transition"
            >
              <option value="">Select Service</option>
              <option>Residential Cleaning</option>
              <option>Commercial Cleaning</option>
              <option>Office Cleaning</option>
              <option>Move-In Cleaning</option>
              <option>Post Construction</option>
              <option>Upholstery Cleaning</option>
              <option>Fumigation</option>
            </select>

          </div>

          {/* Address */}

          <input
            required
            placeholder="Property Address"
            value={form.address}
            onChange={(e) =>
              updateField("address", e.target.value)
            }
            className="w-full border rounded-xl p-4 text-base focus:outline-none focus:ring-2 focus:ring-[#B08D57] focus:border-[#B08D57] transition"
          />

          {/* Date & Time */}

          <div className="grid md:grid-cols-2 gap-6">

            <input
              required
              type="date"
              value={form.preferredDate}
              onChange={(e) =>
                updateField("preferredDate", e.target.value)
              }
              className="border rounded-xl p-4 text-base focus:outline-none focus:ring-2 focus:ring-[#B08D57] focus:border-[#B08D57] transition"
            />

            <input
              type="time"
              value={form.preferredTime}
              onChange={(e) =>
                updateField("preferredTime", e.target.value)
              }
              className="border rounded-xl p-4 text-base focus:outline-none focus:ring-2 focus:ring-[#B08D57] focus:border-[#B08D57] transition"
            />

          </div>

          {/* Property */}

          <div className="grid md:grid-cols-2 gap-6">

            <select
              value={form.propertyType}
              onChange={(e) =>
                updateField("propertyType", e.target.value)
              }
              className="border rounded-xl p-4 text-base focus:outline-none focus:ring-2 focus:ring-[#B08D57] focus:border-[#B08D57] transition"
            >
              <option value="">Property Type</option>
              <option>Apartment</option>
              <option>Duplex</option>
              <option>Bungalow</option>
              <option>Office</option>
              <option>Warehouse</option>
              <option>Commercial Building</option>
            </select>

            <input
              type="number"
              placeholder="Square Meters"
              value={form.squareMeters}
              onChange={(e) =>
                updateField("squareMeters", e.target.value)
              }
              className="border rounded-xl p-4 text-base focus:outline-none focus:ring-2 focus:ring-[#B08D57] focus:border-[#B08D57] transition"
            />

          </div>

          {/* Rooms */}

          <div className="grid md:grid-cols-2 gap-6">

            <input
              type="number"
              placeholder="Bedrooms"
              value={form.bedrooms}
              onChange={(e) =>
                updateField("bedrooms", e.target.value)
              }
              className="border rounded-xl p-4 text-base focus:outline-none focus:ring-2 focus:ring-[#B08D57] focus:border-[#B08D57] transition"
            />

            <input
              type="number"
              placeholder="Bathrooms"
              value={form.bathrooms}
              onChange={(e) =>
                updateField("bathrooms", e.target.value)
              }
              className="w-full border rounded-xl p-4 text-base focus:outline-none focus:ring-2 focus:ring-[#B08D57] focus:border-[#B08D57] transition resize-none"
            />

          </div>

          {/* Notes */}

          <textarea
            rows={5}
            placeholder="Additional Information"
            value={form.notes}
            onChange={(e) =>
              updateField("notes", e.target.value)
            }
            className="w-full border rounded-xl p-4 text-base focus:outline-none focus:ring-2 focus:ring-[#B08D57] focus:border-[#B08D57] transition resize-none"
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#1A3C6E] hover:bg-[#00A3E0] text-white py-4 rounded-xl font-semibold text-base md:text-lg transition duration-300"
          >
            {loading ? "Submitting..." : "Book Cleaning Service"}
          </button>

        </motion.form>

      </div>
    </section>
  );
}