"use client";

import { useState } from "react";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
} from "lucide-react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement |
      HTMLTextAreaElement |
      HTMLSelectElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    setLoading(true);
    setSuccess("");
    setError("");

    try {
      const response = await fetch("/api/contacts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
       body: JSON.stringify({
  name: formData.name,
  email: formData.email,
  phone: formData.phone,
  service: formData.service,
  message: formData.message,
}),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error ||
            data.message ||
            "Failed to submit request"
        );
      }

      setSuccess(
        "Thank you! Your request has been submitted successfully. We'll contact you shortly."
      );

      setFormData({
        name: "",
        email: "",
        phone: "",
        service: "",
        message: "",
      });

    } catch (err: any) {
      setError(
        err.message ||
          "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="pt-40 bg-[#F8F6F2]">
      {/* HERO */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-20 text-center">

          <span className="inline-block bg-[#B08D57]/10 text-[#B08D57] px-4 py-2 rounded-full text-sm font-medium">
            Contact PrimeFinish Services
          </span>

          <h1 className="mt-6 text-5xl md:text-6xl font-bold text-[#1C1C1C]">
            Get In Touch
          </h1>

          <p className="mt-6 text-lg text-gray-600 max-w-2xl mx-auto">
            Need a quote, cleaning consultation, or emergency
            cleaning service? Our team is ready to help.
          </p>

        </div>
      </section>

      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-20">

          <div className="grid lg:grid-cols-2 gap-12">

            <div className="bg-white p-10 rounded-3xl shadow-sm">

              <h2 className="text-3xl font-bold text-[#1C1C1C]">
                Request A Free Quote
              </h2>

              <p className="mt-3 text-gray-600">
                Fill in your details and we'll contact you shortly.
              </p>

              <form
                onSubmit={handleSubmit}
                className="mt-8 space-y-5"
              >

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Full Name"
                  required
                  className="w-full border border-gray-200 rounded-xl px-5 py-4 focus:outline-none focus:border-[#B08D57]"
                />

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Email Address"
                  required
                  className="w-full border border-gray-200 rounded-xl px-5 py-4 focus:outline-none focus:border-[#B08D57]"
                />

                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Phone Number"
                  required
                  className="w-full border border-gray-200 rounded-xl px-5 py-4 focus:outline-none focus:border-[#B08D57]"
                />

                <select
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-200 rounded-xl px-5 py-4 focus:outline-none focus:border-[#B08D57]"
                >
                  <option value="">
                    Select Service
                  </option>

                  <option>
                    Residential Cleaning
                  </option>

                  <option>
                    Office Cleaning
                  </option>

                  <option>
                    Fumigation
                  </option>

                  <option>
                    Move-In Cleaning
                  </option>

                  <option>
                    Upholstery Cleaning
                  </option>

                  <option>
                    Post-Construction Cleaning
                  </option>

                </select>

                <textarea
                  rows={5}
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your cleaning needs..."
                  required
                  className="w-full border border-gray-200 rounded-xl px-5 py-4 focus:outline-none focus:border-[#B08D57]"
                />

                {success && (
                  <div className="rounded-xl bg-green-50 border border-green-200 p-4">
                    <p className="text-green-700">
                      {success}
                    </p>
                  </div>
                )}

                {error && (
                  <div className="rounded-xl bg-red-50 border border-red-200 p-4">
                    <p className="text-red-700">
                      {error}
                    </p>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#1C1C1C] hover:bg-[#B08D57] text-white py-4 rounded-full transition disabled:opacity-70"
                >
                  {loading
                    ? "Sending..."
                    : "Send Request"}
                </button>

              </form>

            </div>

            <div>

              <div className="bg-white p-10 rounded-3xl shadow-sm">

                <h2 className="text-3xl font-bold text-[#1C1C1C]">
                  Contact Information
                </h2>

                <div className="mt-8 space-y-6">

                  <div className="flex gap-4">
                    <Phone className="text-[#B08D57]" />
                    <div>
                      <h3 className="font-semibold">
                        Phone Number
                      </h3>
                      <p className="text-gray-600">
                        07081758365
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <Mail className="text-[#B08D57]" />
                    <div>
                      <h3 className="font-semibold">
                        Email Address
                      </h3>
                      <p className="text-gray-600">
                        primefinishservices@gmail.com
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <MapPin className="text-[#B08D57]" />
                    <div>
                      <h3 className="font-semibold">
                        Office Location
                      </h3>
                      <p className="text-gray-600">
                        Awka, Anambra State, Nigeria
                      </p>
                    </div>
                  </div>

                </div>

              </div>

              <div className="bg-white p-10 rounded-3xl shadow-sm mt-8">

                <div className="flex items-center gap-3">
                  <Clock className="text-[#B08D57]" />

                  <h2 className="text-2xl font-bold text-[#1C1C1C]">
                    Working Hours
                  </h2>
                </div>

                <div className="mt-6 space-y-4 text-gray-700">

                  <div className="flex justify-between">
                    <span>Monday</span>
                    <span>8:00 AM - 6:00 PM</span>
                  </div>

                  <div className="flex justify-between">
                    <span>Tuesday</span>
                    <span>8:00 AM - 6:00 PM</span>
                  </div>

                  <div className="flex justify-between">
                    <span>Wednesday</span>
                    <span>8:00 AM - 6:00 PM</span>
                  </div>

                  <div className="flex justify-between">
                    <span>Thursday</span>
                    <span>8:00 AM - 6:00 PM</span>
                  </div>

                  <div className="flex justify-between">
                    <span>Friday</span>
                    <span>8:00 AM - 6:00 PM</span>
                  </div>

                  <div className="flex justify-between">
                    <span>Saturday</span>
                    <span>9:00 AM - 4:00 PM</span>
                  </div>

                  <div className="flex justify-between">
                    <span>Sunday</span>
                    <span>Emergency Only</span>
                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>
      </section>
    </main>
  );
}