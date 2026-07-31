"use client";

import { useEffect, useState } from "react";
import ImageUploader from "./ImageUploader";

interface Service {
  _id?: string;

  title: string;
  slug: string;

  shortDescription: string;
  description: string;

  image: string;

  featured: boolean;

  benefits: string[];

  includes: string[];

  process: string[];

  faqs: {
    question: string;
    answer: string;
  }[];
}

interface Props {
  editing?: Service | null;
  onSuccess: () => void;
  onCancel?: () => void;
}

export default function ServiceForm({
  editing,
  onSuccess,
  onCancel,
}: Props) {
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState<Service>({
  title: "",
  slug: "",
  shortDescription: "",
  description: "",
  image: "",
  featured: false,

  benefits: [],

  includes: [],

  process: [],

  faqs: [],
});
  useEffect(() => {
    if (editing) {
      setForm({
  _id: editing._id,

  title: editing.title,
  slug: editing.slug,

  shortDescription: editing.shortDescription,
  description: editing.description,

  image: editing.image,

  featured: editing.featured,

  benefits: editing.benefits ?? [],

  includes: editing.includes ?? [],

  process: editing.process ?? [],

  faqs: editing.faqs ?? [],
});
    }
  }, [editing]);

  function updateField(key: keyof Service, value: any) {
    setForm((prev) => ({
      ...prev,
      [key]: value,
    }));
  }

function addFaq() {
  updateField("faqs", [
    ...form.faqs,
    {
      question: "",
      answer: "",
    },
  ]);
}

function updateFaq(
  index: number,
  key: "question" | "answer",
  value: string
) {
  const updated = [...form.faqs];

  updated[index][key] = value;

  updateField("faqs", updated);
}

function removeFaq(index: number) {
  updateField(
    "faqs",
    form.faqs.filter((_, i) => i !== index)
  );
}

  function generateSlug(title: string) {
    return title
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9 ]/g, "")
      .replace(/\s+/g, "-");
  }

  async function handleSubmit(
    e: React.FormEvent
  ) {
    e.preventDefault();

    setLoading(true);

    try {
      const url = editing
        ? `/api/services/${editing._id}`
        : "/api/services";

      const method = editing ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!data.success) {
        throw new Error(data.error);
      }

      alert(
        editing
          ? "Service updated successfully."
          : "Service added successfully."
      );

      if (!editing) {
        setForm({
          title: "",
          slug: "",
          shortDescription: "",
          description: "",
          image: "",
          featured: false,
          benefits: [],
          includes: [],
          process: [],
          faqs: [],
        });
      }

      onSuccess();

      if (editing && onCancel) {
        onCancel();
      }
    } catch (err: any) {
      alert(err.message);
    }

    setLoading(false);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-3xl shadow p-8 space-y-6"
    >
      <ImageUploader
        value={form.image}
        onChange={(url) =>
          updateField("image", url)
        }
      />

      <input
        placeholder="Service Title"
        className="w-full border rounded-xl p-4"
        value={form.title}
        onChange={(e) => {
          updateField("title", e.target.value);

          if (!editing) {
            updateField(
              "slug",
              generateSlug(e.target.value)
            );
          }
        }}
        required
      />

      <input
        placeholder="Slug"
        className="w-full border rounded-xl p-4 bg-gray-100"
        value={form.slug}
        readOnly
      />

      <textarea
        rows={3}
        placeholder="Short Description"
        className="w-full border rounded-xl p-4"
        value={form.shortDescription}
        onChange={(e) =>
          updateField(
            "shortDescription",
            e.target.value
          )
        }
        required
      />

      <textarea
        rows={6}
        placeholder="Full Description"
        className="w-full border rounded-xl p-4"
        value={form.description}
        onChange={(e) =>
          updateField(
            "description",
            e.target.value
          )
        }
        required
      />
      <div>

  <label className="block font-semibold mb-2">
    Benefits
  </label>

  <p className="text-sm text-gray-500 mb-3">
    Enter one benefit per line.
  </p>

  <textarea
    rows={6}
    className="w-full border rounded-xl p-4"
    placeholder={`Eco-friendly products
Flexible scheduling
Background checked staff
Premium equipment`}
    value={form.benefits.join("\n")}
    onChange={(e) =>
      updateField(
        "benefits",
        e.target.value
          .split("\n")
          .map((item) => item.trim())
          .filter(Boolean)
      )
    }
  />

  <div>

  <label className="block font-semibold mb-2">
    What's Included
  </label>

  <p className="text-sm text-gray-500 mb-3">
    Enter one item per line.
  </p>

  <textarea
    rows={6}
    className="w-full border rounded-xl p-4"
    placeholder={`Dusting
Vacuuming
Kitchen Cleaning
Bathroom Sanitisation
Window Cleaning`}
    value={form.includes.join("\n")}
    onChange={(e) =>
      updateField(
        "includes",
        e.target.value
          .split("\n")
          .map(item => item.trim())
          .filter(Boolean)
      )
    }
  />

  <div>

  <label className="block font-semibold mb-2">
    How It Works
  </label>

  <p className="text-sm text-gray-500 mb-3">
    Enter one step per line.
  </p>

  <textarea
    rows={6}
    className="w-full border rounded-xl p-4"
    placeholder={`Book Service
Schedule Appointment
Professional Cleaning
Quality Inspection
Enjoy Your Clean Space`}
    value={form.process.join("\n")}
    onChange={(e) =>
      updateField(
        "process",
        e.target.value
          .split("\n")
          .map(item => item.trim())
          .filter(Boolean)
      )
    }
  />


  <div>

  <div className="flex items-center justify-between mb-4">

    <div>

      <h3 className="font-semibold text-lg">
        Frequently Asked Questions
      </h3>

      <p className="text-sm text-gray-500">
        Add common questions customers ask.
      </p>

    </div>

    <button
      type="button"
      onClick={addFaq}
      className="bg-[#C7B59A] hover:bg-[#b49e7f] text-white px-5 py-2 rounded-lg"
    >
      + Add FAQ
    </button>

  </div>

  <div className="space-y-6">

    {form.faqs.map((faq, index) => (

      <div
        key={index}
        className="border rounded-xl p-5 bg-gray-50"
      >

        <input
          type="text"
          placeholder="Question"
          className="w-full border rounded-lg p-3 mb-3"
          value={faq.question}
          onChange={(e) =>
            updateFaq(
              index,
              "question",
              e.target.value
            )
          }
        />

        <textarea
          rows={4}
          placeholder="Answer"
          className="w-full border rounded-lg p-3"
          value={faq.answer}
          onChange={(e) =>
            updateFaq(
              index,
              "answer",
              e.target.value
            )
          }
        />

        <div className="mt-3 text-right">

          <button
            type="button"
            onClick={() => removeFaq(index)}
            className="text-red-600 hover:text-red-700"
          >
            Remove FAQ
          </button>

        </div>

      </div>

    ))}

  </div>

</div>

</div>

</div>

</div>

      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          checked={form.featured}
          onChange={(e) =>
            updateField(
              "featured",
              e.target.checked
            )
          }
        />

        <span>Featured Service</span>
      </div>

      <div className="flex gap-4">
        <button
          disabled={loading}
          className="bg-blue-600 hover:bg-blue-700 text-white rounded-xl px-8 py-4"
        >
          {loading
            ? editing
              ? "Updating..."
              : "Saving..."
            : editing
            ? "Update Service"
            : "Save Service"}
        </button>

        {editing && (
          <button
            type="button"
            onClick={onCancel}
            className="bg-gray-300 hover:bg-gray-400 rounded-xl px-8 py-4"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}