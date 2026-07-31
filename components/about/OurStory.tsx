"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function OurStory() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-20">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Image */}

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: .7 }}
            viewport={{ once: true }}
          >
            <Image
              src="/images/about-story.jpg"
              alt="PrimeFinish Services"
              width={700}
              height={800}
              className="rounded-3xl shadow-xl object-cover w-full"
            />
          </motion.div>

          {/* Content */}

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: .7 }}
            viewport={{ once: true }}
          >

            <span className="uppercase tracking-[4px] text-sm font-semibold text-[#B08D57]">
              Our Story
            </span>

            <h2 className="mt-6 text-4xl md:text-5xl font-bold text-[#1C1C1C] leading-tight">
              Creating Cleaner Spaces,
              Building Lasting Relationships
            </h2>

            <p className="mt-8 text-gray-600 leading-8">
              Primefinish was founded with one simple goal:
              to provide dependable, professional and high-quality
              cleaning services that homes and businesses can trust.
            </p>

            <p className="mt-6 text-gray-600 leading-8">
              We believe that a clean environment contributes to
              healthier living, improved productivity and greater
              peace of mind. Every service we provide is carried out
              with professionalism, attention to detail and genuine
              care for our clients.
            </p>

            <p className="mt-6 text-gray-600 leading-8">
              Whether it is residential cleaning, commercial cleaning,
              post-construction cleaning, upholstery cleaning,
              fumigation or specialised services, our commitment
              remains the same—to exceed expectations through
              consistency, reliability and exceptional customer care.
            </p>

          </motion.div>

        </div>

      </div>
    </section>
  );
}