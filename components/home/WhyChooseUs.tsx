"use client";

import { motion } from "framer-motion";
import {
  ShieldCheck,
  Sparkles,
  Leaf,
  Clock3,
} from "lucide-react";

const features = [
  {
    icon: ShieldCheck,
    title: "Experienced Professionals",
    description:
      "Our trained and trusted cleaning specialists deliver exceptional results with professionalism and attention to detail.",
  },
  {
    icon: Leaf,
    title: "Eco-Friendly Cleaning",
    description:
      "We use safe and environmentally friendly cleaning products that protect your family, staff and the environment.",
  },
  {
    icon: Clock3,
    title: "Reliable & On-Time",
    description:
      "We value your time. Our team arrives promptly and completes every cleaning service efficiently.",
  },
  {
    icon: Sparkles,
    title: "100% Satisfaction",
    description:
      "Customer satisfaction is our priority. We don't just clean—we leave every space fresh, spotless and inviting.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-16 md:py-20 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-20">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto"
        >
          <span className="uppercase tracking-[3px] text-sm text-[#B08D57] font-semibold">
            Why Primefinish 
          </span>

          <h2 className="mt-5 text-3xl sm:text-4xl md:text-5xl font-bold text-[#1C1C1C]">
            Professional Cleaning You Can Trust
          </h2>

          <p className="mt-6 text-gray-600 text-base md:text-lg leading-relaxed">
            We combine skilled professionals, premium cleaning
            techniques and exceptional customer service to give every
            client a cleaner, healthier and more comfortable space.
          </p>
        </motion.div>

        {/* Cards */}

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-8 mt-20">

          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.15,
                }}
                viewport={{ once: true }}
                className="
bg-[#F8F8F8]
rounded-3xl
p-6
md:p-8
hover:shadow-xl
hover:-translate-y-2
transition-all
duration-300
group
"
              >
                <div className="w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-[#B08D57]/10 flex items-center justify-center group-hover:bg-[#B08D57] transition">

                  <Icon
                    size={26}
                    className="text-[#B08D57] group-hover:text-white transition"
                  />

                </div>

                <h3 className="mt-8 text-xl md:text-2xl font-bold text-[#1C1C1C]">
                  {feature.title}
                </h3>

                <p className="mt-4 text-gray-600 text-sm md:text-base leading-7">
                  {feature.description}
                </p>

              </motion.div>
            );
          })}

        </div>
      </div>
    </section>
  );
}