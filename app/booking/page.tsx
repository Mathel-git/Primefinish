"use client";

import { useEffect, useState } from "react";

interface Service {
  _id: string;
  title: string;
}

export default function BookingPage() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    address: "",
    propertyType: "",
    squareMeters: "",
    bedrooms: "",
    bathrooms: "",
    preferredDate: "",
    preferredTime: "",
    message: "",
  });

  useEffect(() => {
    async function loadServices() {
      try {
        const res = await fetch("/api/services");
        const data = await res.json();

        if (data.success) {
          setServices(data.data);
        }
      } catch (err) {
        console.error(err);
      }
    }

    loadServices();
  }, []);

  function updateField(key: string, value: string) {
    setForm((prev) => ({
      ...prev,
      [key]: value,
    }));
  }

  async function handleSubmit(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    setLoading(true);

    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!data.success) {
        throw new Error(
          data.error || "Unable to submit booking."
        );
      }

      alert("Your booking has been submitted successfully.");

      setForm({
        name: "",
        email: "",
        phone: "",
        service: "",
        address: "",
        propertyType: "",
        squareMeters: "",
        bedrooms: "",
        bathrooms: "",
        preferredDate: "",
        preferredTime: "",
        message: "",
      });

    } catch (err: any) {
      alert(err.message);
    }

    setLoading(false);
  }

  return (
    <main className="pt-40 pb-24 bg-gray-50 min-h-screen">

      <div className="max-w-3xl mx-auto px-6">

        <div className="text-center mb-12">

          <h1 className="text-5xl font-bold text-[#1C1C1C]">
            Book Our Cleaning Service
          </h1>

          <p className="mt-5 text-gray-600">
            Complete the form below and our team will
            contact you shortly to confirm your booking.
          </p>

        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-3xl shadow-lg p-10 space-y-6"
        >

          <input
            required
            placeholder="Full Name"
            className="w-full border rounded-xl p-4"
            value={form.name}
            onChange={(e) =>
              updateField("name", e.target.value)
            }
          />

          <input
            required
            type="email"
            placeholder="Email Address"
            className="w-full border rounded-xl p-4"
            value={form.email}
            onChange={(e) =>
              updateField("email", e.target.value)
            }
          />

          <input
            required
            placeholder="Phone Number"
            className="w-full border rounded-xl p-4"
            value={form.phone}
            onChange={(e) =>
              updateField("phone", e.target.value)
            }
          />

          <input
            required
            placeholder="Property Address"
            className="w-full border rounded-xl p-4"
            value={form.address}
            onChange={(e) =>
              updateField("address", e.target.value)
            }
          />

          {/* Property Information */}

          <div className="grid md:grid-cols-2 gap-6">

            <select
              required
              value={form.propertyType}
              onChange={(e) =>
                updateField("propertyType", e.target.value)
              }
              className="border rounded-xl p-4"
            >
              <option value="">
                Property Type
              </option>

              <option>Apartment</option>
              <option>Bungalow</option>
              <option>Duplex</option>
              <option>Terrace House</option>
              <option>Office</option>
              <option>Warehouse</option>
              <option>Commercial Building</option>
              <option>School</option>
              <option>Hospital</option>
              <option>Church</option>
              <option>Hotel</option>

            </select>

            <input
              type="number"
              placeholder="Approximate Size (m²)"
              value={form.squareMeters}
              onChange={(e) =>
                updateField("squareMeters", e.target.value)
              }
              className="border rounded-xl p-4"
            />

          </div>

          {/* Rooms */}

          <div className="grid md:grid-cols-2 gap-6">

            <input
              type="number"
              placeholder="Number of Bedrooms"
              value={form.bedrooms}
              onChange={(e) =>
                updateField("bedrooms", e.target.value)
              }
              className="border rounded-xl p-4"
            />

            <input
              type="number"
              placeholder="Number of Bathrooms"
              value={form.bathrooms}
              onChange={(e) =>
                updateField("bathrooms", e.target.value)
              }
              className="border rounded-xl p-4"
            />

          </div>

          <select
            required
            className="w-full border rounded-xl p-4"
            value={form.service}
            onChange={(e) =>
              updateField("service", e.target.value)
            }
          >

            <option value="">
              Select a Service
            </option>

            {services.map((service) => (

              <option
                key={service._id}
                value={service.title}
              >
                {service.title}
              </option>

            ))}

          </select>

          <div className="grid md:grid-cols-2 gap-6">

            <input
              required
              type="date"
              className="border rounded-xl p-4"
              value={form.preferredDate}
              onChange={(e) =>
                updateField(
                  "preferredDate",
                  e.target.value
                )
              }
            />

            <input
              required
              type="time"
              className="border rounded-xl p-4"
              value={form.preferredTime}
              onChange={(e) =>
                updateField(
                  "preferredTime",
                  e.target.value
                )
              }
            />

          </div>

          <textarea
            rows={5}
            placeholder="Additional Message"
            className="w-full border rounded-xl p-4"
            value={form.message}
            onChange={(e) =>
              updateField("message", e.target.value)
            }
          />

          <button
            disabled={loading}
            className="w-full bg-[#1C1C1C] hover:bg-[#B08D57] text-white rounded-xl py-4 text-lg font-semibold transition"
          >
            {loading
              ? "Submitting..."
              : "Book Service"}
          </button>

        </form>

      </div>

    </main>
  );
}