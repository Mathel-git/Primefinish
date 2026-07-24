"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  Home,
  Building2,
  SprayCan,
  Sofa,
  Truck,
  Hammer,
  Sparkles,
} from "lucide-react";

interface Service {
  _id: string;
  title: string;
  slug: string;
  shortDescription: string;
  image: string;
  featured: boolean;
}

const icons: Record<string, any> = {
  "Residential Cleaning": Home,
  "Office Cleaning": Building2,
  "Commercial Cleaning": Building2,
  Fumigation: SprayCan,
  "Move In": Truck,
  "Move-In Cleaning": Truck,
  "Move Out": Truck,
  "Upholstery Cleaning": Sofa,
  Laundry: Sofa,
  "Post Construction": Hammer,
  "Post-Construction Cleaning": Hammer,
};

export default function Services() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadServices() {
      try {
        const res = await fetch("/api/services");

        const data = await res.json();

        if (data.success) {
          const sorted = [...data.data].sort(
            (a, b) =>
              Number(b.featured) -
              Number(a.featured)
          );

          setServices(sorted);
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    loadServices();
  }, []);

  return (
    <section
      id="services"
      className="py-24 bg-[#F7F5F2]"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-20">

        {/* Header */}

        <div className="text-center max-w-3xl mx-auto">

          <span className="uppercase tracking-[3px] text-sm text-[#B48A5A] font-semibold">
            Our Services
          </span>

          <h2 className="mt-4 text-4xl md:text-5xl font-bold text-[#1A1A1A]">
            Premium Cleaning Solutions
          </h2>

          <p className="mt-6 text-gray-600 leading-relaxed">
            We deliver exceptional cleaning services tailored to homes,
            offices and commercial spaces with professionalism,
            reliability and attention to detail.
          </p>

        </div>

        {/* Loading */}

        {loading && (
          <div className="text-center mt-16">
            <p className="text-gray-500">
              Loading services...
            </p>
          </div>
        )}

        {/* Empty */}

        {!loading && services.length === 0 && (
          <div className="text-center mt-16">
            <p className="text-gray-500">
              No services available.
            </p>
          </div>
        )}

        {/* Cards */}

        {!loading && services.length > 0 && (

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">

            {services.map((service, index) => {

              const Icon =
                icons[service.title] ||
                Sparkles;

              return (

                <motion.div
                  key={service._id}
                  whileHover={{
                    y: -8,
                  }}
                  transition={{
                    duration: 0.3,
                  }}
                  className="bg-white rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all border border-[#ECE7E0]"
                >

                  <div className="w-16 h-16 rounded-2xl bg-[#B48A5A]/10 flex items-center justify-center">

                    <Icon
                      size={30}
                      className="text-[#B48A5A]"
                    />

                  </div>

                  <h3 className="mt-6 text-2xl font-semibold text-[#1A1A1A]">
                    {service.title}
                  </h3>

                  <p className="mt-4 text-gray-600 leading-relaxed line-clamp-3">
                    {service.shortDescription}
                  </p>

                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-block mt-6 text-[#B48A5A] font-semibold hover:translate-x-1 transition"
                  >
                    Learn More →
                  </Link>

                </motion.div>

              );
            })}

          </div>

        )}

      </div>
    </section>
  );
}