"use client";

import { motion } from "framer-motion";
import {
  Target,
  Eye,
  ShieldCheck,
  Users,
  Sparkles,
  Award,
} from "lucide-react";

const team = [
  {
    name: "Uche Mathew",
    position: "Chief Executive Officer",
    image: "/images/team-1.jpg",
  },
  {
    name: "Sarah Johnson",
    position: "Operations Manager",
    image: "/images/team-operations.jpg",
  },
  {
    name: "Daniel Okeke",
    position: "Customer Relations Manager",
    image: "/images/team-customer.jpg",
  },
  {
    name: "Grace Michael",
    position: "Cleaning Supervisor",
    image: "/images/team-supervisor.jpg",
  },
];

export default function AboutPage() {
  return (
    <main>

      {/* HERO */}
      <section className="relative h-[500px] flex items-center justify-center overflow-hidden">
        <img
          src="/images/about-banner.jpg"
          alt="PrimeFinish Services"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/55" />

        <div className="relative text-center text-white z-10">
          <h1 className="text-5xl md:text-6xl font-bold">
            About PrimeFinish Services
          </h1>

          <p className="mt-5 text-lg max-w-2xl mx-auto">
            Delivering professional cleaning solutions
            with excellence, reliability and care.
          </p>
        </div>
      </section>

      {/* COMPANY STORY */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-20">

          <div className="grid lg:grid-cols-2 gap-16 items-center">

            <div>
              <img
                src="/images/about-prime.jpg"
                alt="Our Story"
                className="rounded-6xl shadow-xl"
              />
            </div>

            {/* Floating Stats Card */}
            <div className="absolute bottom-8 right-8 bg-white rounded-3xl shadow-2xl p-8">

              <h3 className="text-4xl font-bold text-[#1C1C1C]">
                100+
              </h3>

              <p className="text-gray-500">
                Successful Projects
              </p>

            </div>

            <div>
              <span className="uppercase tracking-[3px] text-[#C7B59A] font-semibold">
                Our Story
              </span>

              <h2 className="text-5xl font-bold mt-4">
                A Commitment To Clean,
                Healthy Spaces
              </h2>

              <p className="mt-6 text-gray-600 leading-relaxed">
                PrimeFinish Services was established to
                provide premium residential and commercial
                cleaning solutions that exceed client
                expectations.
              </p>

              <p className="mt-4 text-gray-600 leading-relaxed">
                Through innovation, professionalism and
                attention to detail, we help homes,
                offices and facilities maintain the
                highest standards of cleanliness.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* MISSION VISION VALUES */}
      <section className="bg-[#F8F7F4] py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-20">

          <div className="grid md:grid-cols-3 gap-8">

            <div className="bg-white p-10 rounded-3xl shadow-sm">
              <Target
                size={40}
                className="text-[#C7B59A]"
              />

              <h3 className="text-2xl font-bold mt-5">
                Our Mission
              </h3>

              <p className="mt-4 text-gray-600">
                To provide exceptional cleaning
                services that create healthier,
                safer and more productive spaces.
              </p>
            </div>

            <div className="bg-white p-10 rounded-3xl shadow-sm">
              <Eye
                size={40}
                className="text-[#C7B59A]"
              />

              <h3 className="text-2xl font-bold mt-5">
                Our Vision
              </h3>

              <p className="mt-4 text-gray-600">
                To become the most trusted cleaning
                and facility care company in Africa.
              </p>
            </div>

            <div className="bg-white p-10 rounded-3xl shadow-sm">
              <ShieldCheck
                size={40}
                className="text-[#C7B59A]"
              />

              <h3 className="text-2xl font-bold mt-5">
                Core Values
              </h3>

              <p className="mt-4 text-gray-600">
                Integrity, Excellence, Reliability,
                Professionalism and Customer
                Satisfaction.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-20">

          <div className="text-center">
            <span className="text-[#C7B59A] uppercase tracking-[3px]">
              Why Choose Us
            </span>

            <h2 className="text-5xl font-bold mt-4">
              What Makes Us Different
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mt-16">

            <div className="text-center">
              <Users
                size={42}
                className="mx-auto text-[#C7B59A]"
              />

              <h3 className="text-xl font-bold mt-4">
                Experienced Team
              </h3>
            </div>

            <div className="text-center">
              <Sparkles
                size={42}
                className="mx-auto text-[#C7B59A]"
              />

              <h3 className="text-xl font-bold mt-4">
                Premium Cleaning
              </h3>
            </div>

            <div className="text-center">
              <Award
                size={42}
                className="mx-auto text-[#C7B59A]"
              />

              <h3 className="text-xl font-bold mt-4">
                Quality Guaranteed
              </h3>
            </div>

          </div>

        </div>
      </section>

      {/* TEAM */}
      <section className="bg-[#F8F7F4] py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-20">

          <div className="text-center">
            <span className="text-[#C7B59A] uppercase tracking-[3px]">
              Leadership Team
            </span>

            <h2 className="text-5xl font-bold mt-4">
              Meet Our Team
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">
            {team.map((member, index) => (
              <div
                key={index}
                className="bg-white rounded-3xl overflow-hidden shadow-sm"
              >
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-80 object-cover"
                />

                <div className="p-6">
                  <h3 className="font-bold text-xl">
                    {member.name}
                  </h3>

                  <p className="text-[#C7B59A] mt-2">
                    {member.position}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

    </main>
  );
}