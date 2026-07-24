"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Users,
  Building2,
  Award,
  CheckCircle,
} from "lucide-react";

interface WebsiteData {
  happyClients: string;
  propertiesCleaned: string;
  yearsExperience: string;
  satisfactionRate: string;
}

export default function Stats() {
  const [website, setWebsite] =
    useState<WebsiteData>({
      happyClients: "100+",
      propertiesCleaned: "100+",
      yearsExperience: "5+",
      satisfactionRate: "99%",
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

  const stats = [
    {
      icon: Users,
      number: website.happyClients,
      label: "Happy Clients",
    },
    {
      icon: Building2,
      number: website.propertiesCleaned,
      label: "Properties Cleaned",
    },
    {
      icon: Award,
      number: website.yearsExperience,
      label: "Years Experience",
    },
    {
      icon: CheckCircle,
      number: website.satisfactionRate,
      label: "Client Satisfaction",
    },
  ];

  return (
    <section className="py-24 bg-[#F8F6F2]">
      <div className="max-w-7xl mx-auto px-6 lg:px-20">

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {stats.map((stat, index) => {
            const Icon = stat.icon;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{ once: true }}
                transition={{
                  delay: index * 0.1,
                }}
                className="bg-white rounded-3xl p-8 text-center shadow-lg"
              >
                <div className="w-16 h-16 mx-auto rounded-full bg-[#8BC34A]/15 flex items-center justify-center">
                  <Icon
                    size={30}
                    className="text-[#8BC34A]"
                  />
                </div>

                <h3 className="mt-6 text-4xl font-bold text-[#222]">
                  {stat.number}
                </h3>

                <p className="mt-2 text-gray-600">
                  {stat.label}
                </p>

              </motion.div>
            );
          })}

        </div>

      </div>
    </section>
  );
}