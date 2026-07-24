"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  Pencil,
  Trash2,
  Star,
} from "lucide-react";

import ProjectForm from "@/components/admin/ProjectForm";

interface Project {
  _id: string;
  title: string;
  location: string;
  category: string;
  description: string;
  image: string;
  featured: boolean;
  completedAt?: string;
  createdAt?: string;
}

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  const [editingProject, setEditingProject] =
    useState<Project | null>(null);

  async function loadProjects() {
    try {
      const res = await fetch("/api/projects");
      const data = await res.json();

      if (data.success) {
        setProjects(data.data);
      }
    } catch (error) {
      console.error(error);
    }

    setLoading(false);
  }

  useEffect(() => {
    loadProjects();
  }, []);

  async function deleteProject(id: string) {
    if (!confirm("Delete this project?")) return;

    try {
      const res = await fetch(
        `/api/projects/${id}`,
        {
          method: "DELETE",
        }
      );

      const data = await res.json();

      if (data.success) {
        loadProjects();
      } else {
        alert(data.error);
      }
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <main>
      <div className="max-w-7xl mx-auto">

        <div className="mb-10">

          <h1 className="text-4xl font-bold">
            Projects
          </h1>

          <p className="text-gray-500 mt-2">
            Manage completed projects.
          </p>

        </div>

        <div className="mb-10">

          <ProjectForm
            editingProject={editingProject}
            onSuccess={() => {
              loadProjects();
              setEditingProject(null);
            }}
            onCancel={() =>
              setEditingProject(null)
            }
          />

        </div>

        <div className="bg-white rounded-3xl shadow overflow-hidden">

          <table className="w-full">

            <thead className="bg-[#1C1C1C] text-white">

              <tr>

                <th className="p-5 text-left">
                  Image
                </th>

                <th className="p-5 text-left">
                  Title
                </th>

                <th className="p-5 text-left">
                  Category
                </th>

                <th className="p-5 text-left">
                  Location
                </th>

                <th className="p-5 text-center">
                  Featured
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
                    colSpan={6}
                    className="text-center p-10"
                  >
                    Loading...
                  </td>

                </tr>

              ) : projects.length === 0 ? (

                <tr>

                  <td
                    colSpan={6}
                    className="text-center p-10"
                  >
                    No projects found.
                  </td>

                </tr>

              ) : (

                projects.map((project) => (

                  <tr
                    key={project._id}
                    className="border-t hover:bg-gray-50"
                  >

                    <td className="p-5">

                      <div className="relative w-24 h-16 rounded-lg overflow-hidden">

                        <Image
                          src={project.image}
                          alt={project.title}
                          fill
                          className="object-cover"
                        />

                      </div>

                    </td>

                    <td className="p-5 font-semibold">
                      {project.title}
                    </td>

                    <td className="p-5">
                      {project.category}
                    </td>

                    <td className="p-5">
                      {project.location}
                    </td>

                    <td className="text-center">

                      {project.featured ? (
                        <Star
                          size={18}
                          className="mx-auto text-yellow-500 fill-yellow-500"
                        />
                      ) : (
                        "-"
                      )}

                    </td>

                    <td>

                      <div className="flex justify-center gap-3">

                        <button
                          onClick={() =>
                            setEditingProject(project)
                          }
                          className="p-2 rounded-lg bg-blue-100 hover:bg-blue-200"
                          title="Edit"
                        >
                          <Pencil size={18} />
                        </button>

                        <button
                          onClick={() =>
                            deleteProject(project._id)
                          }
                          className="p-2 rounded-lg bg-red-100 hover:bg-red-200"
                          title="Delete"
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