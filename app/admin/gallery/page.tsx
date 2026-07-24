"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  Pencil,
  Trash2,
  Star,
} from "lucide-react";

import GalleryForm from "@/components/admin/GalleryForm";

interface Gallery {
  _id: string;
  title: string;
  category: string;
  image: string;
  featured: boolean;
}

export default function GalleryPage() {
  const [gallery, setGallery] = useState<Gallery[]>([]);
  const [loading, setLoading] = useState(true);

  const [editingGallery, setEditingGallery] =
    useState<Gallery | null>(null);

  async function loadGallery() {
    try {
      const res = await fetch("/api/gallery");
      const data = await res.json();

      if (data.success) {
        setGallery(data.data);
      }
    } catch (error) {
      console.error(error);
    }

    setLoading(false);
  }

  useEffect(() => {
    loadGallery();
  }, []);

  async function deleteImage(id: string) {
    if (!confirm("Delete this image?")) return;

    try {
      const res = await fetch(
        `/api/gallery/${id}`,
        {
          method: "DELETE",
        }
      );

      const data = await res.json();

      if (data.success) {
        loadGallery();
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
            Gallery
          </h1>

          <p className="text-gray-500 mt-2">
            Manage website gallery.
          </p>

        </div>

        <div className="mb-10">

          <GalleryForm
            editingGallery={editingGallery}
            onSuccess={() => {
              setEditingGallery(null);
              loadGallery();
            }}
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
                    colSpan={5}
                    className="p-10 text-center"
                  >
                    Loading...
                  </td>

                </tr>

              ) : gallery.length === 0 ? (

                <tr>

                  <td
                    colSpan={5}
                    className="p-10 text-center"
                  >
                    No gallery images found.
                  </td>

                </tr>

              ) : (

                gallery.map((item) => (

                  <tr
                    key={item._id}
                    className="border-t hover:bg-gray-50"
                  >

                    <td className="p-5">

                      <div className="relative w-24 h-16 rounded-lg overflow-hidden">

                        <Image
                          src={item.image}
                          alt={item.title}
                          fill
                          className="object-cover"
                        />

                      </div>

                    </td>

                    <td className="p-5 font-semibold">
                      {item.title}
                    </td>

                    <td className="p-5">
                      {item.category}
                    </td>

                    <td className="text-center">

                      {item.featured ? (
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
                            setEditingGallery(item)
                          }
                          className="p-2 rounded-lg bg-blue-100 hover:bg-blue-200"
                          title="Edit"
                        >
                          <Pencil size={18} />
                        </button>

                        <button
                          onClick={() =>
                            deleteImage(item._id)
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