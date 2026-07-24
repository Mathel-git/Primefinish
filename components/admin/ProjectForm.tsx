"use client";

import { useEffect, useState } from "react";
import ImageUploader from "./ImageUploader";

interface Project {
  _id?: string;
  title: string;
  location: string;
  category: string;
  description: string;
  image: string;
  featured: boolean;
  completedAt?: string;
}

interface Props {
  onSuccess: () => void;
  editingProject?: Project | null;
  onCancel?: () => void;
}

export default function ProjectForm({
  onSuccess,
  editingProject,
  onCancel,
}: Props) {
  const emptyForm: Project = {
    title: "",
    location: "",
    category: "",
    description: "",
    image: "",
    featured: false,
    completedAt: "",
  };

  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState<Project>(emptyForm);

  useEffect(() => {
    if (editingProject) {
      setForm({
        _id: editingProject._id,
        title: editingProject.title,
        location: editingProject.location,
        category: editingProject.category,
        description: editingProject.description,
        image: editingProject.image,
        featured: editingProject.featured,
        completedAt: editingProject.completedAt
          ? editingProject.completedAt.substring(0, 10)
          : "",
      });
    } else {
      setForm(emptyForm);
    }
  }, [editingProject]);

  function updateField(
    key: keyof Project,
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
      const url = editingProject
        ? `/api/projects/${editingProject._id}`
        : "/api/projects";

      const method = editingProject
        ? "PUT"
        : "POST";

      // Remove MongoDB _id before sending
      const { _id, ...payload } = form;

      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!data.success) {
        throw new Error(
          data.error || "Something went wrong."
        );
      }

      alert(
        editingProject
          ? "Project updated successfully."
          : "Project added successfully."
      );

      setForm(emptyForm);

      if (editingProject) {
        onCancel?.();
      }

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
      className="space-y-6 bg-white rounded-3xl shadow p-8"
    >
      <ImageUploader
        value={form.image}
        onChange={(url) =>
          updateField("image", url)
        }
      />

      <input
        placeholder="Project Title"
        className="w-full border rounded-xl p-4"
        value={form.title}
        onChange={(e) =>
          updateField("title", e.target.value)
        }
        required
      />

      <input
        placeholder="Location"
        className="w-full border rounded-xl p-4"
        value={form.location}
        onChange={(e) =>
          updateField("location", e.target.value)
        }
        required
      />

      <select
        className="w-full border rounded-xl p-4"
        value={form.category}
        onChange={(e) =>
          updateField("category", e.target.value)
        }
        required
      >
        <option value="">
          Select Category
        </option>

        <option>
          Residential Cleaning
        </option>

        <option>
          Office Cleaning
        </option>
       
        <option>
          Industrial Cleaning
        </option>
       
        <option>
          Deep Cleaning
        </option>

        <option>
          Laundry Services
        </option>

        <option>
          Janitorial Services
        </option>

        <option>
          Move-in Cleaning
        </option> 
       
        <option>
          Move-out Cleaning
        </option>
       
        <option>
          Commercial Cleaning
        </option>

        <option>
          Fumigation
        </option>

        <option>
          Upholstery Cleaning
        </option>

        <option>
          Post Construction
        </option>
      </select>

      <textarea
        rows={5}
        placeholder="Project Description"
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

        <span>Featured Project</span>
      </div>

      <input
        type="date"
        className="w-full border rounded-xl p-4"
        value={form.completedAt}
        onChange={(e) =>
          updateField(
            "completedAt",
            e.target.value
          )
        }
      />

      <div className="flex gap-4">
        <button
          disabled={loading}
          className="bg-blue-600 hover:bg-blue-700 text-white rounded-xl px-8 py-4 disabled:opacity-50"
        >
          {loading
            ? editingProject
              ? "Updating..."
              : "Saving..."
            : editingProject
            ? "Update Project"
            : "Save Project"}
        </button>

        {editingProject && (
          <button
            type="button"
            onClick={() => {
              setForm(emptyForm);
              onCancel?.();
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