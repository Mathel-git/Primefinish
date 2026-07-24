"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

interface GalleryItem {
  _id: string;
  title: string;
  category: string;
  image: string;
  featured: boolean;
}

export default function Gallery() {
  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadGallery() {
      try {
        const res = await fetch("/api/gallery");
        const data = await res.json();

        if (data.success) {
          const featured = data.data.filter(
            (item: GalleryItem) => item.featured
          );

          setGallery(
            featured.length ? featured : data.data
          );
        }
      } catch (error) {
        console.error(error);
      }

      setLoading(false);
    }

    loadGallery();
  }, []);

  if (loading) {
    return (
      <section className="py-24 text-center">
        Loading gallery...
      </section>
    );
  }

  if (!gallery.length) {
    return null;
  }

  return (
    <section
      id="gallery"
      className="py-24 bg-white"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-20">

        <div className="text-center">

          <span className="uppercase tracking-[3px] text-sm text-[#8BC34A] font-semibold">
            Gallery
          </span>

          <h2 className="mt-4 text-4xl md:text-5xl font-bold text-[#222]">
            Our Recent Results
          </h2>

          <p className="mt-5 text-gray-600">
            Explore some of our recently completed cleaning projects.
          </p>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-16">

          {gallery.map((item, index) => (

            <motion.div
              key={item._id}
              initial={{
                opacity: 0,
                y: 40,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                delay: index * 0.1,
              }}
              className="overflow-hidden rounded-3xl shadow hover:shadow-xl transition"
            >

              <div className="relative h-80">

                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover hover:scale-110 transition duration-700"
                />

              </div>

              <div className="p-6 bg-white">

                <h3 className="font-bold text-xl">
                  {item.title}
                </h3>

                <p className="mt-2 text-gray-500">
                  {item.category}
                </p>

              </div>

            </motion.div>

          ))}

        </div>

      </div>
    </section>
  );
}