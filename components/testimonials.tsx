"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import Image from "next/image";

interface Testimonial {
  _id: string;
  name: string;
  role: string;
  review: string;
  image: string;
  rating: number;
  featured: boolean;
}

export default function Testimonials() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadTestimonials() {
      try {
        const res = await fetch("/api/testimonials");
        const data = await res.json();

        if (data.success) {
          const sorted = [...data.data].sort(
            (a: Testimonial, b: Testimonial) =>
              Number(b.featured) - Number(a.featured)
          );

          setTestimonials(sorted.slice(0, 6));
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    loadTestimonials();
  }, []);

  return (
    <section
      id="testimonials"
      className="py-16 md:py-20 lg:py-24 bg-[#f8f8f8]"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-20">

        {/* Heading */}

        <div className="text-center max-w-3xl mx-auto">

          <span className="text-[#8BC34A] uppercase tracking-[3px] text-sm font-semibold">
            Testimonials
          </span>

          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold text-[#222]">
            What Our Clients Say
          </h2>

          <p className="mt-5 text-base md:text-lg text-gray-600 leading-relaxed max-w-2xl mx-auto">
            Trusted by homeowners, businesses and property managers who rely
            on PrimeFinish Services for exceptional cleaning solutions.
          </p>

        </div>

        {/* Loading */}

        {loading && (

          <div className="text-center mt-20 text-gray-500">
            Loading testimonials...
          </div>

        )}

        {/* Empty */}

        {!loading && testimonials.length === 0 && (

          <div className="text-center mt-20 text-gray-500">
            No testimonials available.
          </div>

        )}

        {/* Cards */}

        {!loading && testimonials.length > 0 && (

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8 mt-16">

            {testimonials.map((item, index) => (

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
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                whileHover={{
                  y: -8,
                }}
                className="bg-white rounded-3xl p-6 md:p-8shadow-sm hover:shadow-xl transition-all border border-gray-100"
              >

                <div className="flex gap-1">

                  {Array.from({
                    length: item.rating,
                  }).map((_, i) => (

                    <Star
                      key={i}
                      size={18}
                      className="fill-[#8BC34A] text-[#8BC34A]"
                    />

                  ))}

                </div>

                <p className="mt-6 text-sm md:text-base text-gray-600 leading-7 md:leading-8 italic">
                  "{item.review}"
                </p>

                <div className="flex items-center gap-4 mt-8">

                  <div className="relative w-12 h-12 md:w-14 md:h-14 rounded-full overflow-hidden">

                    <Image
                      src={
  item.image && item.image.trim() !== ""
    ? item.image
    : "/images/avatar-placeholder.jpg"
}
                      alt={item.name}
                      fill
                      className="object-cover"
                    />

                  </div>

                  <div>

                    <h4 className="text-base md:text-lg font-semibold text-[#222]">
                      {item.name}
                    </h4>

                    <p className="text-sm text-gray-500">
                      {item.role}
                    </p>

                  </div>

                </div>

              </motion.div>

            ))}

          </div>

        )}

      </div>
    </section>
  );
}