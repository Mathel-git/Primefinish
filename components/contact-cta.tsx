"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Phone, ArrowRight } from "lucide-react";
import Link from "next/link";

interface WebsiteData {
  phone: string;

  contactCtaSubtitle: string;
  contactCtaTitle: string;
  contactCtaDescription: string;

  contactPrimaryText: string;
  contactPrimaryLink: string;

  contactSecondaryText: string;
}

export default function ContactCTA() {
  const [website, setWebsite] =
    useState<WebsiteData>({
      phone: "",

      contactCtaSubtitle: "Get Started Today",

      contactCtaTitle:
        "Need Professional Cleaning Services?",

      contactCtaDescription:
        "Experience spotless results with PrimeFinish Services. Contact our team today for a free quote and discover customized cleaning solutions designed around your needs.",

      contactPrimaryText: "Get Free Quote",

      contactPrimaryLink: "/contact",

      contactSecondaryText: "Call Now",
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
    <section className="py-24 bg-white">

      <div className="max-w-7xl mx-auto px-6 lg:px-20">

        <motion.div
          initial={{
            opacity: 0,
            y: 30,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true }}
          className="bg-[#8BC34A] rounded-[40px] px-8 md:px-16 py-16 text-center"
        >

          <span className="uppercase tracking-widest text-white/80 text-sm font-semibold">
            {website.contactCtaSubtitle}
          </span>

          <h2 className="mt-4 text-4xl md:text-5xl font-bold text-white whitespace-pre-line">
            {website.contactCtaTitle}
          </h2>

          <p className="mt-6 max-w-2xl mx-auto text-white/90 leading-relaxed">
            {website.contactCtaDescription}
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4 mt-10">

            <Link href={website.contactPrimaryLink}>
              <button className="bg-white text-[#222] hover:bg-gray-100 px-8 py-4 rounded-full font-semibold flex items-center justify-center gap-2 transition">
                {website.contactPrimaryText}

                <ArrowRight size={18} />
              </button>
            </Link>

            <a href={`tel:${website.phone}`}>
              <button className="border-2 border-white text-white hover:bg-white hover:text-[#222] px-8 py-4 rounded-full font-semibold flex items-center justify-center gap-2 transition">
                <Phone size={18} />

                {website.contactSecondaryText}
              </button>
            </a>

          </div>

        </motion.div>

      </div>

    </section>
  );
}