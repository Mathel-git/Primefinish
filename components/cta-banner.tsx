"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";

interface WebsiteData {
  ctaTitle: string;
  ctaDescription: string;
  ctaPrimaryText: string;
  ctaPrimaryLink: string;
  ctaSecondaryText: string;
  ctaSecondaryLink: string;
}

export default function CTABanner() {
  const [website, setWebsite] =
    useState<WebsiteData>({
      ctaTitle:
        "Ready to Experience a Spotless Space?",
      ctaDescription:
        "Let PrimeFinish Services transform your home or business with professional, reliable, and eco-friendly cleaning solutions.",
      ctaPrimaryText: "Book Now",
      ctaPrimaryLink: "/booking",
      ctaSecondaryText: "Get Free Quote",
      ctaSecondaryLink: "/contact",
    });

  useEffect(() => {
    async function loadWebsite() {
      try {
        const res = await fetch("/api/website");
        const data = await res.json();

        if (data.success && data.data) {
          setWebsite((prev) => ({
            ...prev,
            ...data.data,
          }));
        }
      } catch (error) {
        console.error(error);
      }
    }

    loadWebsite();
  }, []);

  return (
    <section className="py-24 bg-gradient-to-r from-[#F8F6F2] via-[#48575c] to-[#F8F6F2] text-white">

      <div className="max-w-5xl mx-auto px-6 text-center">

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true }}
          className="text-4xl md:text-6xl font-bold"
        >
          {website.ctaTitle}
        </motion.h2>

        <p className="mt-6 text-lg text-white/80 max-w-3xl mx-auto">
          {website.ctaDescription}
        </p>

        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">

          <Link href={website.ctaPrimaryLink}>
            <button className="bg-white text-[#1A3C6E] px-8 py-4 rounded-full font-semibold hover:scale-105 transition">
              {website.ctaPrimaryText}
            </button>
          </Link>

          <Link href={website.ctaSecondaryLink}>
            <button className="border border-white px-8 py-4 rounded-full hover:bg-white hover:text-[#1A3C6E] transition">
              {website.ctaSecondaryText}
            </button>
          </Link>

        </div>

      </div>

    </section>
  );
}