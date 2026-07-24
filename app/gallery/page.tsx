"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

interface GalleryItem {
  _id: string;
  title: string;
  category: string;
  image: string;
  featured: boolean;
}

export default function GalleryPage() {
  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<GalleryItem | null>(null);

  useEffect(() => {
    async function loadGallery() {
      try {
        const res = await fetch("/api/gallery");
        const data = await res.json();

        if (data.success) {
          setGallery(data.data);
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    loadGallery();
  }, []);

  return (
    <>
      {/* Hero */}

      <section className="pt-40 pb-20 bg-[#F8F6F2]">
        <div className="max-w-7xl mx-auto px-6 text-center">

          <h1 className="text-5xl font-bold text-[#1C1C1C]">
            Our Gallery
          </h1>

          <p className="mt-6 text-lg text-gray-600 max-w-2xl mx-auto">
            Explore some of our completed cleaning projects and see the
            quality, professionalism and attention to detail that make
            PrimeFinish Services the trusted choice.
          </p>

        </div>
      </section>

      {/* Gallery */}

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">

          {loading ? (

            <div className="text-center py-24">
              <h2 className="text-2xl font-semibold">
                Loading Gallery...
              </h2>
            </div>

          ) : gallery.length === 0 ? (

            <div className="text-center py-24">

              <h2 className="text-3xl font-bold">
                No Gallery Images Yet
              </h2>

              <p className="text-gray-500 mt-4">
                Images uploaded from the admin dashboard will appear here.
              </p>

            </div>

          ) : (

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">

              {gallery.map((item) => (

                <div
                  key={item._id}
                  onClick={() => setSelected(item)}
                  className="group cursor-pointer bg-white rounded-3xl overflow-hidden shadow hover:shadow-xl transition"
                >

                  <div className="relative aspect-[4/3] overflow-hidden">

                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width:768px) 100vw, (max-width:1200px) 50vw, 33vw"
                      className="object-cover group-hover:scale-110 transition duration-500"
                    />

                    {item.featured && (

                      <span className="absolute top-4 left-4 bg-[#B08D57] text-white text-xs px-3 py-1 rounded-full">
                        Featured
                      </span>

                    )}

                  </div>

                  <div className="p-6">

                    <p className="text-sm text-[#B08D57] uppercase tracking-wider">
                      {item.category}
                    </p>

                    <h3 className="text-xl font-bold mt-2">
                      {item.title}
                    </h3>

                  </div>

                </div>

              ))}

            </div>

          )}

        </div>
      </section>

      {/* Lightbox */}

      {selected && (

        <div
          className="fixed inset-0 bg-black/90 z-[100] flex items-center justify-center p-6"
          onClick={() => setSelected(null)}
        >

          <div
            className="relative w-full max-w-5xl h-[80vh]"
            onClick={(e) => e.stopPropagation()}
          >

            <Image
              src={selected.image}
              alt={selected.title}
              fill
              sizes="100vw"
              className="object-contain rounded-xl"
            />

            <button
              onClick={() => setSelected(null)}
              className="absolute -top-12 right-0 text-white text-4xl"
            >
              ×
            </button>

          </div>

        </div>

      )}

    </>
  );
}