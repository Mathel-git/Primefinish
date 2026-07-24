"use client";

import { motion } from "framer-motion";
import {
  ShieldCheck,
  BadgeCheck,
  Clock3,
  Sparkles,
} from "lucide-react";

const benefits = [
  {
    icon: ShieldCheck,
    title: "Fully Insured & Trusted",
    description:
      "Our team is professionally trained, insured, and committed to delivering exceptional cleaning standards.",
  },
  {
    icon: BadgeCheck,
    title: "Experienced Professionals",
    description:
      "Years of industry experience allow us to provide reliable and consistent cleaning solutions.",
  },
  {
    icon: Clock3,
    title: "Always On Time",
    description:
      "We value your schedule and ensure punctual arrival and efficient service delivery.",
  },
  {
    icon: Sparkles,
    title: "Outstanding Results",
    description:
      "Every cleaning session is completed with attention to detail, leaving your space spotless.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 bg-[#F8F8F8]">
      <div className="max-w-7xl mx-auto px-6 lg:px-20">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* IMAGE SIDE */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <img
              src="/images/why-choose-us.jpg"
              alt="Professional Cleaning"
              className="rounded-3xl shadow-xl w-full h-[650px] object-cover"
            />
          </motion.div>

          {/* CONTENT SIDE */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-[#8BC34A] uppercase tracking-widest font-semibold text-sm">
              Why Choose PrimeFinish
            </span>

            <h2 className="mt-4 text-4xl lg:text-5xl font-bold text-[#222] leading-tight">
              Professional Cleaning Services You Can Trust
            </h2>

            <p className="mt-6 text-gray-600 leading-relaxed">
              We combine industry expertise, modern equipment,
              eco-friendly practices, and dedicated professionals
              to deliver cleaning services that exceed expectations.
            </p>

            <div className="grid sm:grid-cols-2 gap-6 mt-10">
              {benefits.map((item, index) => {
                const Icon = item.icon;

                return (
                  <div
                    key={index}
                    className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-lg transition"
                  >
                    <div className="w-14 h-14 rounded-full bg-[#8BC34A]/15 flex items-center justify-center mb-4">
                      <Icon
                        size={26}
                        className="text-[#8BC34A]"
                      />
                    </div>

                    <h3 className="font-semibold text-lg text-[#222]">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-gray-600 text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}