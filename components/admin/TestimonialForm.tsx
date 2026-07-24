"use client";

import { useEffect, useState } from "react";
import ImageUploader from "./ImageUploader";

interface Testimonial {
  _id?: string;
  name: string;
  role: string;
  review: string;
  image: string;
  rating: number;
  featured: boolean;
}

interface Props {
  onSuccess: () => void;
  editingTestimonial?: Testimonial | null;
  onCancel?: () => void;
}

export default function TestimonialForm({
  onSuccess,
  editingTestimonial,
  onCancel,
}: Props) {
  const emptyForm: Testimonial = {
    name: "",
    role: "",
    review: "",
    image: "",
    rating: 5,
    featured: false,
  };

  const [loading, setLoading] = useState(false);

  const [form, setForm] =
    useState<Testimonial>(emptyForm);

  useEffect(() => {
    if (editingTestimonial) {
      setForm({
        _id: editingTestimonial._id,
        name: editingTestimonial.name,
        role: editingTestimonial.role,
        review: editingTestimonial.review,
        image: editingTestimonial.image,
        rating: editingTestimonial.rating,
        featured:
          editingTestimonial.featured,
      });
    } else {
      setForm(emptyForm);
    }
  }, [editingTestimonial]);

  function updateField(
    key: keyof Testimonial,
    value: any
  ) {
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

const url = editingTestimonial
  ? `/api/testimonials/${editingTestimonial._id}`
  : "/api/testimonials";

const method = editingTestimonial
  ? "PUT"
  : "POST";
  
      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type":
            "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!data.success) {
        throw new Error(
          data.error ||
            "Unable to save testimonial."
        );
      }

      alert(
        editingTestimonial
          ? "Testimonial updated successfully."
          : "Testimonial added successfully."
      );

      setForm(emptyForm);

      onSuccess();

      if (
        editingTestimonial &&
        onCancel
      ) {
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
      className="space-y-6 bg-white rounded-3xl shadow p-8"
    >

      <ImageUploader
        value={form.image}
        onChange={(url) =>
          updateField("image", url)
        }
      />

      <input
        type="text"
        placeholder="Customer Name"
        value={form.name}
        onChange={(e) =>
          updateField("name", e.target.value)
        }
        className="w-full border rounded-xl p-4"
        required
      />

      <input
        type="text"
        placeholder="Role / Company"
        value={form.role}
        onChange={(e) =>
          updateField("role", e.target.value)
        }
        className="w-full border rounded-xl p-4"
        required
      />

      <textarea
        rows={5}
        placeholder="Customer Review"
        value={form.review}
        onChange={(e) =>
          updateField(
            "review",
            e.target.value
          )
        }
        className="w-full border rounded-xl p-4"
        required
      />

      <div>

        <label className="block mb-2 font-medium">
          Rating
        </label>

        <select
          value={form.rating}
          onChange={(e) =>
            updateField(
              "rating",
              Number(e.target.value)
            )
          }
          className="w-full border rounded-xl p-4"
        >
          <option value={5}>
            ⭐⭐⭐⭐⭐ (5)
          </option>

          <option value={4}>
            ⭐⭐⭐⭐ (4)
          </option>

          <option value={3}>
            ⭐⭐⭐ (3)
          </option>

          <option value={2}>
            ⭐⭐ (2)
          </option>

          <option value={1}>
            ⭐ (1)
          </option>

        </select>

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

        <span>
          Featured Testimonial
        </span>

      </div>

      <div className="flex gap-4">

        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 hover:bg-blue-700 text-white rounded-xl px-8 py-4"
        >
          {loading
            ? editingTestimonial
              ? "Updating..."
              : "Saving..."
            : editingTestimonial
            ? "Update Testimonial"
            : "Save Testimonial"}
        </button>

        {editingTestimonial && (

          <button
            type="button"
            onClick={() => {
              setForm(emptyForm);

              if (onCancel) {
                onCancel();
              }
            }}
            className="bg-gray-300 hover:bg-gray-400 rounded-xl px-8 py-4"
          >
            Cancel
          </button>

        )}

      </div>

    </form>
  );
}