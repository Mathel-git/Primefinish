"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { Pencil, Trash2, Star, Search } from "lucide-react";

import ServiceForm from "@/components/admin/ServiceForm";
interface Service {
  _id: string;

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

export default function ServicesPage() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Service | null>(null);
  const [search, setSearch] = useState("");

  async function loadServices() {
    try {
      const res = await fetch("/api/services");
      const data = await res.json();

      if (data.success) {
        setServices(data.data);
      }
    } catch (error) {
      console.error(error);
    }

    setLoading(false);
  }

  useEffect(() => {
    loadServices();
  }, []);

  async function deleteService(id: string) {
    if (!confirm("Delete this service?")) return;

    try {
      const res = await fetch(`/api/services/${id}`, {
        method: "DELETE",
      });

      const data = await res.json();

      if (data.success) {
        loadServices();
      }
    } catch (error) {
      console.error(error);
    }
  }

  const filteredServices = useMemo(() => {
    return services.filter((service) => {
      const value = search.toLowerCase();

      return (
        service.title.toLowerCase().includes(value) ||
        service.slug.toLowerCase().includes(value) ||
        service.shortDescription.toLowerCase().includes(value)
      );
    });
  }, [services, search]);

  return (
    <main>

      <div className="max-w-7xl mx-auto">

        <div className="flex justify-between items-center mb-8">

          <div>

            <h1 className="text-4xl font-bold">
              Services
            </h1>

            <p className="text-gray-500 mt-2">
              Manage website services.
            </p>

          </div>

          <div className="relative w-96">

            <Search
              size={18}
              className="absolute left-4 top-4 text-gray-400"
            />

            <input
              placeholder="Search services..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full border rounded-xl pl-11 pr-4 py-3"
            />

          </div>

        </div>

        <div className="mb-10">

          <ServiceForm
            editing={editing}
            onSuccess={() => {
              loadServices();
              setEditing(null);
            }}
            onCancel={() => setEditing(null)}
          />

        </div>

        <div className="bg-white rounded-3xl shadow overflow-hidden">

          <table className="w-full">

            <thead className="bg-[#1C1C1C] text-white">

              <tr>
              <th className="p-5 text-left">Image</th>
                <th className="p-5 text-left">Title</th>
                <th className="p-5 text-left">Slug</th>
                <th className="p-5 text-left">Description</th>
                <th className="p-5 text-center">Featured</th>
                <th className="p-5 text-center">Details</th>
                <th className="p-5 text-center">Actions</th>
              </tr>

            </thead>

            <tbody>

              {loading ? (

                <tr>
                  <td colSpan={6} className="text-center p-10">
                    Loading...
                  </td>
                </tr>

              ) : filteredServices.length === 0 ? (

                <tr>
                  <td colSpan={6} className="text-center p-10">
                    No matching services found.
                  </td>
                </tr>

              ) : (

                filteredServices.map((service) => (

                  <tr
                    key={service._id}
                    className="border-t hover:bg-gray-50"
                  >

                    <td className="p-5">

                      <div className="relative w-24 h-16 rounded-lg overflow-hidden">

                        <Image
                          src={service.image}
                          alt={service.title}
                          fill
                          className="object-cover"
                        />

                      </div>

                    </td>

                    <td className="p-5 font-semibold">
                      {service.title}
                    </td>

                    <td className="p-5">
                      {service.slug}
                    </td>

                    <td className="p-5 max-w-sm">
                      <p className="line-clamp-2">
                        {service.shortDescription}
                      </p>
                    </td>

                   <td className="text-center">
  {service.featured ? (
    <Star
      size={18}
      className="mx-auto fill-yellow-500 text-yellow-500"
    />
  ) : (
    "-"
  )}
</td>

<td className="text-center text-sm text-gray-600">

  <div>{service.benefits?.length || 0} Benefits</div>

  <div>{service.includes?.length || 0} Included</div>

  <div>{service.process?.length || 0} Steps</div>

  <div>{service.faqs?.length || 0} FAQs</div>

</td>

<td>
                      <div className="flex justify-center gap-3">

                        <button
                          onClick={() => setEditing(service)}
                          className="bg-blue-100 hover:bg-blue-200 p-2 rounded-lg"
                        >
                          <Pencil size={18} />
                        </button>

                        <button
                          onClick={() => deleteService(service._id)}
                          className="bg-red-100 hover:bg-red-200 p-2 rounded-lg"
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