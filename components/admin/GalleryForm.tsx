"use client";

import { useEffect, useState } from "react";
import ImageUploader from "./ImageUploader";

interface Gallery {
  _id?: string;
  title: string;
  category: string;
  image: string;
  featured: boolean;
}

interface Props {
  onSuccess: () => void;
  editingGallery?: Gallery | null;
  onCancel?: () => void;
}

export default function GalleryForm({
  onSuccess,
  editingGallery,
  onCancel,
}: Props) {
  const emptyForm: Gallery = {
    title: "",
    category: "",
    image: "",
    featured: false,
  };

  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState<Gallery>(emptyForm);

  useEffect(() => {
    if (editingGallery) {
      setForm(editingGallery);
    } else {
      setForm(emptyForm);
    }
  }, [editingGallery]);

  function updateField(
    key: keyof Gallery,
    value: string | boolean
  ) {
    setForm((prev) => ({
      ...prev,
      [key]: value,
    }));
  }

  async function handleSubmit(
    e: React.FormEvent
  ) {
    e.preventDefault();

    if (!form.image) {
      alert("Please upload an image.");
      return;
    }

    setLoading(true);

    try {
      const url = editingGallery
        ? `/api/gallery/${editingGallery._id}`
        : "/api/gallery";

      const method = editingGallery
        ? "PUT"
        : "POST";

      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!data.success) {
        throw new Error(
          data.error || "Something went wrong."
        );
      }

      alert(
        editingGallery
          ? "Gallery updated successfully."
          : "Gallery image added successfully."
      );

      setForm(emptyForm);
      onSuccess();
    } catch (err: any) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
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
        type="text"
        placeholder="Gallery Title"
        value={form.title}
        onChange={(e) =>
          updateField("title", e.target.value)
        }
        className="w-full border rounded-xl p-4"
        required
      />

      <select
        value={form.category}
        onChange={(e) =>
          updateField("category", e.target.value)
        }
        className="w-full border rounded-xl p-4"
        required
      >
        <option value="">
          Select Category
        </option>

        <option value="Residential Cleaning">
          Residential Cleaning
        </option>

        <option value="Commercial Cleaning">
          Commercial Cleaning
        </option>

        <option value="Office Cleaning">
          Office Cleaning
        </option>

        <option value="Move In">
          Move In
        </option>

        <option value="Post Construction">
          Post Construction
        </option>

        <option value="Upholstery Cleaning">
          Upholstery Cleaning
        </option>

        <option value="Fumigation">
          Fumigation
        </option>

        <option value="Laundry">
          Laundry
        </option>

        <option value="Others">
          Others
        </option>
      </select>

      <label className="flex items-center gap-3">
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

        <span className="font-medium">
          Featured Image
        </span>
      </label>

      <div className="flex gap-4">
        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white px-8 py-3 rounded-xl"
        >
          {loading
            ? editingGallery
              ? "Updating..."
              : "Saving..."
            : editingGallery
            ? "Update Image"
            : "Save Image"}
        </button>

        {editingGallery && onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="bg-gray-200 hover:bg-gray-300 px-8 py-3 rounded-xl"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}