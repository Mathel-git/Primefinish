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
    <section className="relative bg-[#F8F6F2] pt-32
sm:pt-36
md:pt-40
lg:pt-48
xl:pt-52 pb-16 md:pb-20 lg:pb-24 overflow-hidden">
      <div className="
absolute
top-0
right-0
w-[260px]
h-[260px]
md:w-[400px]
md:h-[400px]
lg:w-[500px]
lg:h-[500px]
bg-[#B08D57]/10
rounded-full
blur-3xl
"/>

      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-20">
        <div className="grid lg:grid-cols-[1fr_1.2fr] gap-10 md:gap-14 lg:gap-16 items-center">

          {/* LEFT */}
          <motion.div
          className="text-center lg:text-left"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block text-[#B08D57] uppercase tracking-[3px] text-sm font-medium">
              {hero.badge}
            </span>

            <h1 className="mt-5 text-[#1C1C1C] text-4xl
sm:text-5xl
md:text-6xl
lg:text-6xl
xl:text-7xl
font-bold leading-tight text-center lg:text-left">
              {hero.title}
            </h1>

            <p className="mt-6 text-gray-600 text-base md:text-lg leading-relaxed max-w-lg
lg:max-w-xl mx-auto lg:mx-0 text-center lg:text-left">
              {hero.description}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mt-8 justify-center lg:justify-start">
              <a
                href={hero.primaryButtonLink}
                className="bg-[#1C1C1C] hover:bg-[#B08D57] text-white px-8 py-4 rounded-full transition w-full sm:w-auto text-center"
              >
                {hero.primaryButtonText}
              </a>

              <a
                href={hero.secondaryButtonLink}
               className="border border-[#1C1C1C] text-[#1C1C1C] hover:bg-[#1C1C1C] hover:text-white px-8 py-4 rounded-full transition w-full sm:w-auto text-center"
              >
                {hero.secondaryButtonText}
              </a>
            </div>

            <div className="flex flex-wrap justify-center lg:justify-start gap-8 md:gap-14 mt-10">

  <div className="text-center">
    <h3 className="text-3xl font-bold text-[#1C1C1C]">
      {hero.projectsCompleted}+
    </h3>

    <p className="text-gray-500 text-sm">
      Projects Completed
    </p>
  </div>

  <div className="text-center">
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
  className="
w-full
aspect-[4/3]
lg:aspect-auto
object-cover
rounded-[24px]
md:rounded-[30px]
shadow-2xl
"
/>

            <div className="
absolute
bottom-4
left-4
md:-bottom-8
md:-left-8
bg-white
p-5
md:p-8
rounded-3xl
shadow-2xl
max-w-[190px]
sm:max-w-[220px]
md:max-w-[260px]">
              <h3 className="text-[#1C1C1C] text-xl md:text-2xl font-bold">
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