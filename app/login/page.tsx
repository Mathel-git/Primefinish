"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function updateField(
    key: "email" | "password",
    value: string
  ) {
    setForm((prev) => ({
      ...prev,
      [key]: value,
    }));

    setError("");
  }

  async function handleSubmit(
    e: React.FormEvent
  ) {
    e.preventDefault();

    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!data.success) {
        throw new Error(
          data.message || "Login failed"
        );
      }

      router.push("/admin");
      router.refresh();

    } catch (err: any) {
      setError(err.message);
    }

    setLoading(false);
  }

  return (
    <main className="min-h-screen bg-[#F6F7FB] flex items-center justify-center p-6">

      <div className="bg-white shadow-2xl rounded-3xl w-full max-w-md p-10">

        <div className="text-center">

          <h1 className="text-4xl font-bold text-[#1C1C1C]">
            Admin Login
          </h1>

          <p className="mt-3 text-gray-500">
            Sign in to your PrimeFinish dashboard.
          </p>

        </div>

        <form
          onSubmit={handleSubmit}
          className="mt-10 space-y-6"
        >

          <div>

            <label className="block mb-2 font-medium">
              Email
            </label>

            <input
              type="email"
              required
              value={form.email}
              onChange={(e) =>
                updateField(
                  "email",
                  e.target.value
                )
              }
              className="w-full rounded-xl border p-4 outline-none focus:border-blue-600"
            />

          </div>

          <div>

            <label className="block mb-2 font-medium">
              Password
            </label>

            <input
              type="password"
              required
              value={form.password}
              onChange={(e) =>
                updateField(
                  "password",
                  e.target.value
                )
              }
              className="w-full rounded-xl border p-4 outline-none focus:border-blue-600"
            />

          </div>

          {error && (

            <div className="bg-red-100 text-red-700 rounded-xl p-4">
              {error}
            </div>

          )}

          <button
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-xl py-4 font-semibold disabled:opacity-50"
          >
            {loading
              ? "Signing In..."
              : "Sign In"}
          </button>

        </form>

      </div>

    </main>
  );
}