"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

interface HeroData {
  badge: string;
  title: string;
  description: string;
  image: string;
  primaryButtonText: string;
  primaryButtonLink: string;
  secondaryButtonText: string;
  secondaryButtonLink: string;
  projectsCompleted: number;
  clientSatisfaction: string;
  floatingTitle: string;
  floatingDescription: string;
}

interface WebsiteData {
  hero: HeroData;
}

export default function Hero() {
  const [website, setWebsite] = useState<WebsiteData | null>(null);

  useEffect(() => {
    async function loadWebsite() {
      try {
        const res = await fetch("/api/website");
        const data = await res.json();

        if (data.success) {
          setWebsite(data.data);
        }
      } catch (err) {
        console.error(err);
      }
    }

    loadWebsite();
  }, []);

  if (!website) return null;

  const hero = website.hero;

  return (
    <section className="relative bg-[#F8F6F2] pt-52 pb-24 overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#B08D57]/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-20">
        <div className="grid lg:grid-cols-[1fr_1.2fr] gap-16 items-center">

          {/* LEFT */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block text-[#B08D57] uppercase tracking-[3px] text-sm font-medium">
              {hero.badge}
            </span>

            <h1 className="mt-6 text-[#1C1C1C] text-5xl md:text-6xl xl:text-7xl font-bold leading-[1.05]">
              {hero.title}
            </h1>

            <p className="mt-8 text-gray-600 text-lg leading-relaxed max-w-xl">
              {hero.description}
            </p>

            <div className="flex flex-wrap gap-4 mt-10">
              <a
                href={hero.primaryButtonLink}
                className="bg-[#1C1C1C] hover:bg-[#B08D57] text-white px-8 py-4 rounded-full transition"
              >
                {hero.primaryButtonText}
              </a>

              <a
                href={hero.secondaryButtonLink}
                className="border border-[#1C1C1C] text-[#1C1C1C] hover:bg-[#1C1C1C] hover:text-white px-8 py-4 rounded-full transition"
              >
                {hero.secondaryButtonText}
              </a>
            </div>

            <div className="flex gap-12 mt-14">
              <div>
                <h3 className="text-3xl font-bold text-[#1C1C1C]">
                  {hero.projectsCompleted}+
                </h3>

                <p className="text-gray-500 text-sm">
                  Projects Completed
                </p>
              </div>

              <div>
                <h3 className="text-3xl font-bold text-[#1C1C1C]">
                  {hero.clientSatisfaction}
                </h3>

                <p className="text-gray-500 text-sm">
                  Client Satisfaction
                </p>
              </div>
            </div>
          </motion.div>

          {/* RIGHT */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="relative"
          >
            <Image
  src={
    hero.image && hero.image.trim() !== ""
      ? hero.image
      : "/images/about-cleaning.jpg"
  }
  alt="PrimeFinish Services"
  width={1200}
  height={700}
  sizes="(max-width: 768px) 100vw, 50vw"
  className="w-full h-auto rounded-[30px] shadow-2xl"
/>

            <div className="absolute -bottom-8 -left-8 bg-white p-8 rounded-3xl shadow-2xl max-w-[260px]">
              <h3 className="text-[#1C1C1C] text-2xl font-bold">
                {hero.floatingTitle}
              </h3>

              <p className="text-gray-500 mt-3 text-sm leading-relaxed">
                {hero.floatingDescription}
              </p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}