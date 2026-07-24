"use client";

import { motion } from "framer-motion";
import {
  FileText,
  Calendar,
  Sparkles,
  CheckCircle,
} from "lucide-react";

const steps = [
  {
    icon: FileText,
    number: "01",
    title: "Request a Quote",
    description:
      "Tell us about your cleaning needs and receive a free, no-obligation quote.",
  },
  {
    icon: Calendar,
    number: "02",
    title: "Schedule Service",
    description:
      "Choose a convenient date and time that works best for you.",
  },
  {
    icon: Sparkles,
    number: "03",
    title: "Professional Cleaning",
    description:
      "Our trained team arrives fully equipped to deliver exceptional cleaning results.",
  },
  {
    icon: CheckCircle,
    number: "04",
    title: "Enjoy Your Space",
    description:
      "Relax and enjoy a spotless, fresh, and healthier environment.",
  },
];

export default function Process() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-20">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">
          <span className="text-[#8BC34A] uppercase tracking-widest text-sm font-semibold">
            Our Process
          </span>

          <h2 className="mt-4 text-4xl lg:text-5xl font-bold text-[#222]">
            Simple Steps To A Cleaner Space
          </h2>

          <p className="mt-5 text-gray-600 leading-relaxed">
            We make professional cleaning easy with a simple,
            transparent process designed around your convenience.
          </p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">

          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="relative"
              >
                <div className="bg-[#F8F8F8] rounded-3xl p-8 h-full hover:shadow-xl transition duration-300">

                  <div className="flex items-center justify-between">
                    <div className="w-16 h-16 rounded-full bg-[#8BC34A]/15 flex items-center justify-center">
                      <Icon
                        size={28}
                        className="text-[#8BC34A]"
                      />
                    </div>

                    <span className="text-4xl font-bold text-[#8BC34A]/20">
                      {step.number}
                    </span>
                  </div>

                  <h3 className="mt-6 text-xl font-semibold text-[#222]">
                    {step.title}
                  </h3>

                  <p className="mt-4 text-gray-600 leading-relaxed text-sm">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            );
          })}

        </div>
      </div>
    </section>
  );
}