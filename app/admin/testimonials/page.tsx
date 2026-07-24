"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  Pencil,
  Trash2,
  Star,
} from "lucide-react";

import TestimonialForm from "@/components/admin/TestimonialForm";

interface Testimonial {
  _id: string;
  name: string;
  role: string;
  review: string;
  image: string;
  rating: number;
  featured: boolean;
}

export default function TestimonialsPage() {
  const [testimonials, setTestimonials] =
    useState<Testimonial[]>([]);

  const [loading, setLoading] =
    useState(true);

  const [
    editingTestimonial,
    setEditingTestimonial,
  ] = useState<Testimonial | null>(null);

  async function loadTestimonials() {
    try {
      const res = await fetch(
        "/api/testimonials"
      );

      const data = await res.json();

      if (data.success) {
        setTestimonials(data.data);
      }
    } catch (error) {
      console.error(error);
    }

    setLoading(false);
  }

  useEffect(() => {
    loadTestimonials();
  }, []);

  async function deleteTestimonial(
    id: string
  ) {
    if (
      !confirm(
        "Delete this testimonial?"
      )
    )
      return;

    try {
      const res = await fetch(
        `/api/testimonials/${id}`,
        {
          method: "DELETE",
        }
      );

      const data = await res.json();

      if (data.success) {
        loadTestimonials();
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
            Testimonials
          </h1>

          <p className="text-gray-500 mt-2">
            Manage customer reviews.
          </p>

        </div>

        <div className="mb-10">

          <TestimonialForm
            editingTestimonial={
              editingTestimonial
            }
            onSuccess={() => {
              loadTestimonials();
              setEditingTestimonial(
                null
              );
            }}
            onCancel={() =>
              setEditingTestimonial(
                null
              )
            }
          />

        </div>

        <div className="bg-white rounded-3xl shadow overflow-hidden">

          <table className="w-full">

            <thead className="bg-[#1C1C1C] text-white">

              <tr>

                <th className="p-5 text-left">
                  Photo
                </th>

                <th className="p-5 text-left">
                  Name
                </th>

                <th className="p-5 text-left">
                  Role
                </th>

                <th className="p-5 text-center">
                  Rating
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

              ) : testimonials.length ===
                0 ? (

                <tr>

                  <td
                    colSpan={6}
                    className="text-center p-10"
                  >
                    No testimonials found.
                  </td>

                </tr>

              ) : (

                testimonials.map(
                  (
                    testimonial
                  ) => (

                    <tr
                      key={
                        testimonial._id
                      }
                      className="border-t hover:bg-gray-50"
                    >

                      <td className="p-5">

                        <div className="relative w-16 h-16 rounded-full overflow-hidden">

                          <Image
                            src={
                              testimonial.image
                            }
                            alt={
                              testimonial.name
                            }
                            fill
                            className="object-cover"
                          />

                        </div>

                      </td>

                      <td className="p-5 font-semibold">
                        {
                          testimonial.name
                        }
                      </td>

                      <td className="p-5">
                        {
                          testimonial.role
                        }
                      </td>

                      <td className="text-center">

                        <div className="flex justify-center gap-1">

                          {[
                            ...Array(
                              testimonial.rating
                            ),
                          ].map(
                            (
                              _,
                              index
                            ) => (
                              <Star
                                key={
                                  index
                                }
                                size={
                                  18
                                }
                                className="text-yellow-500 fill-yellow-500"
                              />
                            )
                          )}

                        </div>

                      </td>

                      <td className="text-center">

                        {testimonial.featured ? (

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
                              setEditingTestimonial(
                                testimonial
                              )
                            }
                            className="p-2 rounded-lg bg-blue-100 hover:bg-blue-200"
                            title="Edit"
                          >
                            <Pencil
                              size={18}
                            />
                          </button>

                          <button
                            onClick={() =>
                              deleteTestimonial(
                                testimonial._id
                              )
                            }
                            className="p-2 rounded-lg bg-red-100 hover:bg-red-200"
                            title="Delete"
                          >
                            <Trash2
                              size={18}
                            />
                          </button>

                        </div>

                      </td>

                    </tr>

                  )
                )

              )}

            </tbody>

          </table>

        </div>

      </div>
    </main>
  );
}