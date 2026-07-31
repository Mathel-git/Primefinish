"use client";

import { motion } from "framer-motion";
import {
  Target,
  Eye,
  ShieldCheck,
  Users,
  Sparkles,
  Award,
  Link,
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

  <section className="relative h-[520px] flex items-center justify-center overflow-hidden">

    <img
      src="/images/about-banner.jpg"
      alt="PrimeFinish Services"
      className="absolute inset-0 w-full h-full object-cover"
    />

    <div className="absolute inset-0 bg-black/60" />

    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: .8 }}
      className="relative z-10 text-center text-white px-6"
    >

      <span className="uppercase tracking-[5px] text-[#C7B59A] font-semibold">
        About Primefinish
      </span>

      <h1 className="mt-6 text-5xl md:text-7xl font-bold leading-tight">
        Excellence In Every <br />
        Cleaning Service
      </h1>

      <p className="mt-8 text-lg md:text-xl max-w-3xl mx-auto leading-8 text-white/90">
        We provide premium residential and commercial
        cleaning services with professionalism,
        integrity and unmatched attention to detail.
      </p>

    </motion.div>

  </section>

  {/* OUR STORY */}

  <section className="py-28 bg-white">

    <div className="max-w-7xl mx-auto px-6 lg:px-20">

      <div className="grid lg:grid-cols-2 gap-20 items-center">

        {/* IMAGE */}

        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: .8 }}
          viewport={{ once: true }}
          className="relative"
        >

          <img
            src="/images/about-story.jpg"
            alt="Primefinish"
            className="rounded-[35px] shadow-2xl w-full"
          />

          <div className="absolute -bottom-8 -right-8 bg-white rounded-3xl shadow-xl p-8">

            <h3 className="text-5xl font-bold text-[#1C1C1C]">
              250+
            </h3>

            <p className="text-gray-500 mt-2">
              Successful Projects
            </p>

          </div>

        </motion.div>

        {/* CONTENT */}

        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: .8 }}
          viewport={{ once: true }}
        >

          <span className="uppercase tracking-[4px] text-[#C7B59A] font-semibold">
            Our Story
          </span>

          <h2 className="text-5xl font-bold mt-5 leading-tight text-[#1C1C1C]">

            Creating Cleaner Spaces,
            Building Lasting Relationships

          </h2>

          <p className="mt-8 text-gray-600 leading-8">

            Primefinish was founded with one
            simple goal — to provide dependable,
            professional and high-quality cleaning
            services that homes and businesses can
            confidently rely on.

          </p>

          <p className="mt-6 text-gray-600 leading-8">

            We believe that a clean environment creates
            healthier living, better productivity and
            greater peace of mind. Every project is
            approached with professionalism,
            accountability and exceptional attention
            to detail.

          </p>

          <p className="mt-6 text-gray-600 leading-8">

            From residential cleaning and commercial
            facilities to post-construction cleaning,
            upholstery care and fumigation services,
            our commitment remains unchanged —
            delivering outstanding results while
            building lasting relationships with every
            client we serve.

          </p>

          <div className="grid grid-cols-2 gap-6 mt-12">

            <div className="bg-[#F8F7F4] rounded-2xl p-6">

              <h3 className="text-4xl font-bold text-[#C7B59A]">
                98%
              </h3>

              <p className="mt-2 text-gray-600">
                Client Satisfaction
              </p>

            </div>

            <div className="bg-[#F8F7F4] rounded-2xl p-6">

              <h3 className="text-4xl font-bold text-[#C7B59A]">
                24/7
              </h3>

              <p className="mt-2 text-gray-600">
                Customer Support
              </p>

            </div>

          </div>

        </motion.div>

      </div>

    </div>

  </section>
     {/* MISSION & VISION */}

<section className="py-28 bg-[#F8F7F4]">

  <div className="max-w-7xl mx-auto px-6 lg:px-20">

    <div className="text-center max-w-3xl mx-auto">

      <span className="uppercase tracking-[4px] text-[#C7B59A] font-semibold">
        Our Purpose
      </span>

      <h2 className="text-5xl font-bold mt-5">
        Driven By Excellence
      </h2>

      <p className="mt-6 text-gray-600 leading-8">
        Everything we do is guided by our commitment
        to quality, professionalism and customer
        satisfaction.
      </p>

    </div>

    <div className="grid lg:grid-cols-2 gap-10 mt-20">

      {/* Mission */}

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: .6 }}
        viewport={{ once: true }}
        className="bg-white rounded-[30px] p-12 shadow-sm"
      >

        <Target
          size={52}
          className="text-[#C7B59A]"
        />

        <h3 className="text-3xl font-bold mt-8">
          Our Mission
        </h3>

        <p className="mt-6 text-gray-600 leading-8">

          To deliver dependable, professional and
          environmentally responsible cleaning
          services that consistently exceed client
          expectations through quality workmanship,
          integrity and exceptional customer care.

        </p>

      </motion.div>

      {/* Vision */}

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: .8 }}
        viewport={{ once: true }}
        className="bg-white rounded-[30px] p-12 shadow-sm"
      >

        <Eye
          size={52}
          className="text-[#C7B59A]"
        />

        <h3 className="text-3xl font-bold mt-8">
          Our Vision
        </h3>

        <p className="mt-6 text-gray-600 leading-8">

          To become Nigeria's most trusted cleaning
          company by setting new standards of
          excellence, innovation and customer
          satisfaction across residential and
          commercial cleaning services.

        </p>

      </motion.div>

    </div>

  </div>

</section>

{/* WHAT SETS US APART */}

<section className="py-28 bg-white">

  <div className="max-w-7xl mx-auto px-6 lg:px-20">

    <div className="text-center max-w-3xl mx-auto">

      <span className="uppercase tracking-[4px] text-[#C7B59A] font-semibold">
        Why Primefinish
      </span>

      <h2 className="text-5xl font-bold mt-5">
        What Sets Us Apart
      </h2>

      <p className="mt-6 text-gray-600 leading-8">

        We combine experienced professionals,
        modern equipment and customer-focused
        service to deliver exceptional cleaning
        experiences every time.

      </p>

    </div>

    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-20">

      <motion.div
        whileHover={{ y: -10 }}
        className="bg-[#F8F7F4] rounded-3xl p-8"
      >

        <Users
          size={42}
          className="text-[#C7B59A]"
        />

        <h3 className="text-2xl font-bold mt-8">
          Experienced Team
        </h3>

        <p className="mt-5 text-gray-600 leading-7">

          Skilled professionals delivering
          consistent quality with every visit.

        </p>

      </motion.div>

      <motion.div
        whileHover={{ y: -10 }}
        className="bg-[#F8F7F4] rounded-3xl p-8"
      >

        <Sparkles
          size={42}
          className="text-[#C7B59A]"
        />

        <h3 className="text-2xl font-bold mt-8">
          Premium Cleaning
        </h3>

        <p className="mt-5 text-gray-600 leading-7">

          Attention to every detail ensures
          outstanding cleaning results.

        </p>

      </motion.div>

      <motion.div
        whileHover={{ y: -10 }}
        className="bg-[#F8F7F4] rounded-3xl p-8"
      >

        <ShieldCheck
          size={42}
          className="text-[#C7B59A]"
        />

        <h3 className="text-2xl font-bold mt-8">
          Trusted Service
        </h3>

        <p className="mt-5 text-gray-600 leading-7">

          Integrity, honesty and reliability
          are at the heart of every project.

        </p>

      </motion.div>

      <motion.div
        whileHover={{ y: -10 }}
        className="bg-[#F8F7F4] rounded-3xl p-8"
      >

        <Award
          size={42}
          className="text-[#C7B59A]"
        />

        <h3 className="text-2xl font-bold mt-8">
          Quality Guaranteed
        </h3>

        <p className="mt-5 text-gray-600 leading-7">

          We strive for complete customer
          satisfaction on every cleaning service.

        </p>

      </motion.div>

    </div>

  </div>

</section>

      {/* LEADERSHIP TEAM */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-20">

          <div className="text-center mb-16">

            <span className="uppercase tracking-[3px] text-[#C7B59A] font-semibold">
              Leadership Team
            </span>

            <h2 className="text-4xl md:text-5xl font-bold mt-4">
              Meet Our Team
            </h2>

            <p className="mt-6 text-gray-600 max-w-3xl mx-auto">
              Our dedicated professionals bring experience, integrity and a
              passion for excellence to every project, ensuring our clients
              receive exceptional service every time.
            </p>

          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

            {team.map((member, index) => (

              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="bg-[#F8F7F4] rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition duration-300"
              >

                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-80 object-cover"
                />

                <div className="p-6 text-center">

                  <h3 className="text-xl font-bold">
                    {member.name}
                  </h3>

                  <p className="mt-2 text-[#C7B59A] font-medium">
                    {member.position}
                  </p>

                </div>

              </motion.div>

            ))}

          </div>

        </div>
      </section>

      {/* OUR VALUES */}
      <section className="py-24 bg-[#F8F7F4]">
        <div className="max-w-7xl mx-auto px-6 lg:px-20">

          <div className="text-center mb-16">

            <span className="uppercase tracking-[3px] text-[#C7B59A] font-semibold">
              Our Values
            </span>

            <h2 className="text-4xl md:text-5xl font-bold mt-4">
              The Principles That Guide Everything We Do
            </h2>

            <p className="mt-6 text-gray-600 max-w-3xl mx-auto">
              Every project we undertake is driven by a commitment to quality,
              integrity, professionalism and customer satisfaction. These values
              define who we are and why our clients continue to trust PrimeFinish
              Services.
            </p>

          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

            <div className="bg-white rounded-3xl p-8 shadow-sm hover:shadow-xl transition">

              <h3 className="text-2xl font-bold mb-4">
                Excellence
              </h3>

              <p className="text-gray-600 leading-8">
                We strive for excellence in every cleaning project,
                paying attention to even the smallest details.
              </p>

            </div>

            <div className="bg-white rounded-3xl p-8 shadow-sm hover:shadow-xl transition">

              <h3 className="text-2xl font-bold mb-4">
                Integrity
              </h3>

              <p className="text-gray-600 leading-8">
                Honesty, transparency and accountability are at
                the heart of every relationship we build.
              </p>

            </div>

            <div className="bg-white rounded-3xl p-8 shadow-sm hover:shadow-xl transition">

              <h3 className="text-2xl font-bold mb-4">
                Reliability
              </h3>

              <p className="text-gray-600 leading-8">
                Our clients can count on us to deliver consistent,
                dependable and timely services every time.
              </p>

            </div>

            <div className="bg-white rounded-3xl p-8 shadow-sm hover:shadow-xl transition">

              <h3 className="text-2xl font-bold mb-4">
                Customer First
              </h3>

              <p className="text-gray-600 leading-8">
                We build lasting relationships by understanding
                each client's needs and exceeding expectations.
              </p>

            </div>

          </div>

        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="py-24">

        <div className="max-w-5xl mx-auto px-6 text-center">

          <span className="uppercase tracking-[3px] text-[#C7B59A] font-semibold">
            Ready To Work With Us?
          </span>

          <h2 className="text-4xl md:text-5xl font-bold mt-5">
            Experience Professional Cleaning
            You Can Trust
          </h2>

          <p className="mt-6 text-gray-600 text-lg max-w-3xl mx-auto leading-8">
            Whether you need residential cleaning, commercial cleaning,
            post-construction cleaning or specialised facility maintenance,
            Primefinish is ready to deliver exceptional results with
            professionalism and attention to detail.
          </p>

          <div className="mt-12 flex flex-col sm:flex-row justify-center gap-5">

            <Link href="/booking">

              <button className="bg-[#1C1C1C] hover:bg-[#B08D57] text-white px-10 py-4 rounded-full transition duration-300">
                Book Our Service
              </button>

            </Link>

            <Link href="/contact">

              <button className="border border-[#1C1C1C] px-10 py-4 rounded-full hover:bg-[#1C1C1C] hover:text-white transition duration-300">
                Contact Us
              </button>

            </Link>

          </div>

        </div>

      </section>

    </main>
  );
}
