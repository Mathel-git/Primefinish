"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

interface AboutData {
  image: string;
  title: string;
  heading: string;
  paragraphOne: string;
  paragraphTwo: string;
  mission: string;
  vision: string;
  values: string[];
  successfulProjects: number;
}

export default function About() {
  const [about, setAbout] = useState<AboutData | null>(null);

  useEffect(() => {
    async function loadAbout() {
      try {
        const res = await fetch("/api/website");
        const data = await res.json();

        if (data.success) {
          setAbout(data.data.about);
        }
      } catch (error) {
        console.error(error);
      }
    }

    loadAbout();
  }, []);

  if (!about) return null;

  return (
    <section
      id="about"
      className="bg-white py-28 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-20">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* LEFT IMAGE */}

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="relative"
          >

  <Image
  src={about.image}
  alt={about.title}
  width={800}
  height={650}
  sizes="(max-width: 768px) 100vw, 50vw"
  className="w-full h-auto rounded-[30px] shadow-xl"
/>
            <div className="absolute bottom-8 left-8 bg-white rounded-3xl shadow-2xl p-8">

              <h3 className="text-4xl font-bold text-[#1C1C1C]">
                {about.successfulProjects}+
              </h3>

              <p className="text-gray-500">
                Successful Projects
              </p>

            </div>

          </motion.div>

          {/* RIGHT CONTENT */}

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >

            <span className="uppercase tracking-[3px] text-[#B08D57] text-sm font-medium">
              {about.title}
            </span>

            <h2 className="mt-5 text-4xl md:text-5xl font-bold text-[#1C1C1C] leading-tight">
              {about.heading}
            </h2>

            <p className="mt-6 text-gray-600 leading-relaxed text-lg">
              {about.paragraphOne}
            </p>

            <p className="mt-4 text-gray-600 leading-relaxed">
              {about.paragraphTwo}
            </p>

            {/* Mission */}

            <div className="mt-10">

              <h3 className="text-2xl font-semibold text-[#1C1C1C]">
                Our Mission
              </h3>

              <p className="mt-3 text-gray-600">
                {about.mission}
              </p>

            </div>

            {/* Vision */}

            <div className="mt-8">

              <h3 className="text-2xl font-semibold text-[#1C1C1C]">
                Our Vision
              </h3>

              <p className="mt-3 text-gray-600">
                {about.vision}
              </p>

            </div>

            {/* Values */}

            <div className="mt-8">

              <h3 className="text-2xl font-semibold text-[#1C1C1C]">
                Core Values
              </h3>

              <ul className="mt-4 grid grid-cols-2 gap-3 text-gray-600">

                {about.values.map((value, index) => (
                  <li key={index}>
                    ✓ {value}
                  </li>
                ))}

              </ul>

            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
}