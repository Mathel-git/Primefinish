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
      });
    }
  }, [editing]);

  function updateField(key: keyof Service, value: any) {
    setForm((prev) => ({
      ...prev,
      [key]: value,
    }));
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