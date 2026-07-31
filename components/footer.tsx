"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";

import {
  Phone,
  Mail,
  MapPin,
} from "lucide-react";

import {
  FaFacebookF,
  FaInstagram,
  FaTiktok,
} from "react-icons/fa6";

interface WebsiteData {
  companyName: string;
  logo: string;

  contact: {
    phone: string;
    email: string;
    address: string;
  };

  social: {
    facebook: string;
    instagram: string;
    linkedin: string;
    twitter: string;
    tiktok: string;
  };

  footer: {
    description: string;
    copyright: string;
  };
}

export default function Footer() {

  const [website, setWebsite] =
    useState<WebsiteData | null>(null);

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

  return (

    <footer>

      {/* ================= TOP CTA ================= */}

      <section className="bg-[#3F3B38] py-12">

        <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-20">

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center text-center lg:text-left">

            <div>

              <h2 className="text-white text-3xl md:text-4xl font-bold leading-tight">

                If you have any questions about our services,
                please contact us!

              </h2>

            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">

              <Phone
                size={34}
                className="text-[#C7B59A]"
              />

             <span className="text-white text-xl sm:text-2xl lg:text-3xl font-bold break-all">

                {website.contact.phone}

              </span>

            </div>

          <div className="flex justify-center lg:justify-end">

              <Link
                href="/contact"
                className="bg-[#C7B59A] text-white px-12 py-4 uppercase tracking-[5px] font-semibold hover:bg-[#b7a284] transition"
              >

                Write To Us

              </Link>

            </div>

          </div>

        </div>

      </section>

      {/* ================= MAIN FOOTER ================= */}

      <section className="bg-white py-16">

        <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-20">

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">

            {/* ================= CONTACT ================= */}

            <div>

              <h3 className="text-3xl font-bold mb-8">

                Contact

              </h3>

              <Image
                src={website.logo || "/images/Primefinish-logo.png"}
                alt={website.companyName}
                width={220}
                height={77}
               className="mb-8 w-[180px] md:w-[220px] h-auto"
              />

              <div className="space-y-5">

                <div className="flex items-start gap-3">

                  <Phone
                    size={20}
                    className="text-[#C7B59A]"
                  />

                  <span className="font-semibold text-lg">

                    {website.contact.phone}

                  </span>

                </div>

                <div className="flex items-start gap-3">

                  <Mail
                    size={20}
                    className="text-[#C7B59A]"
                  />

                  <span>

                    {website.contact.email}

                  </span>

                </div>

                <div className="flex items-start gap-3">

                  <MapPin
                    size={20}
                    className="text-[#C7B59A]"
                  />

                  <span>

                    {website.contact.address}

                  </span>

                </div>

              </div>

            </div>

            {/* ================= SERVICES ================= */}

            <div>

              <h3 className="text-3xl font-bold mb-8">

                Services

              </h3>

              <ul className="space-y-3 text-gray-700">

                <li>

                  <Link
                    href="/services/residential-cleaning"
                    className="hover:text-[#C7B59A] transition"
                  >

                    Residential Cleaning

                  </Link>

                </li>

                <li>

                  <Link
                    href="/services/office-cleaning"
                    className="hover:text-[#C7B59A] transition"
                  >

                    Office Cleaning

                  </Link>

                </li>

                <li>

                  <Link
                    href="/services/commercial-cleaning"
                    className="hover:text-[#C7B59A] transition"
                  >

                    Commercial Cleaning

                  </Link>

                </li>

                <li>

                  <Link
                    href="/services/fumigation"
                    className="hover:text-[#C7B59A] transition"
                  >

                    Fumigation

                  </Link>

                </li>

                <li>

                  <Link
                    href="/services/move-in-cleaning"
                    className="hover:text-[#C7B59A] transition"
                  >

                    Move-In Cleaning

                  </Link>

                </li>

                <li>

                  <Link
                    href="/services/upholstery-cleaning"
                    className="hover:text-[#C7B59A] transition"
                  >

                    Upholstery Cleaning

                  </Link>

                </li>

                <li>

                  <Link
                    href="/services/post-construction-cleaning"
                    className="hover:text-[#C7B59A] transition"
                  >

                    Post-Construction Cleaning

                  </Link>

                </li>

              </ul>

              <h4 className="text-xl font-semibold mt-10 mb-5">

                Follow Us

              </h4>

             <div className="flex flex-wrap gap-4">

                {website.social.facebook && (

                  <a
                    href={website.social.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-[#1877F2] rounded-xl flex items-center justify-center text-white hover:scale-110 transition"
                  >

                    <FaFacebookF size={20} />

                  </a>

                )}

                {website.social.instagram && (

                  <a
                    href={website.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-xl flex items-center justify-center text-white hover:scale-110 transition bg-gradient-to-br from-[#F58529] via-[#DD2A7B] to-[#8134AF]"
                  >

                    <FaInstagram size={20} />

                  </a>

                )}

                {website.social.tiktok && (

                  <a
                    href={website.social.tiktok}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-black rounded-xl flex items-center justify-center text-white hover:scale-110 transition"
                  >

                    <FaTiktok size={20} />

                  </a>

                )}

              </div>

            </div>
                        {/* WRITE TO US */}
            <div className="lg:col-span-2">
              <h3 className="text-3xl font-bold mb-8">
                Write to Us
              </h3>

              <form className="space-y-4">

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                  <input
                    type="text"
                    placeholder="Name"
                    className="border border-gray-300 px-4 py-4 outline-none focus:border-[#C7B59A]"
                  />

                  <input
                    type="email"
                    placeholder="Email"
                    className="border border-gray-300 px-4 py-4 outline-none focus:border-[#C7B59A]"
                  />

                </div>

                <input
                  type="tel"
                  placeholder="Phone"
                  className="w-full border border-gray-300 px-4 py-4 outline-none focus:border-[#C7B59A]"
                />

                <textarea
                  rows={5}
                  placeholder="Message"
                  className="w-full border border-gray-300 px-4 py-4 outline-none resize-none focus:border-[#C7B59A]"
                />

                <button
                  type="submit"
                  className="w-full bg-[#C7B59A] text-white py-4 font-semibold hover:bg-[#b7a284] transition"
                >
                  SEND MESSAGE
                </button>

              </form>

            </div>

          </div>

          {/* NAVIGATION */}

          <div className="mt-20 border-t border-gray-200 pt-10">

            <h3 className="text-2xl font-bold mb-6">
              Navigation
            </h3>

          <div className="
grid
grid-cols-2
sm:grid-cols-3
lg:flex
lg:flex-wrap
gap-4
text-base
lg:text-lg
">

              <Link
                href="/about"
                className="hover:text-[#C7B59A] transition"
              >
                About
              </Link>

              <Link
                href="/contact"
                className="hover:text-[#C7B59A] transition"
              >
                Contact
              </Link>

              <Link
                href="/service-policy"
                className="hover:text-[#C7B59A] transition"
              >
                Service Policy
              </Link>

              <Link
                href="/faqs"
                className="hover:text-[#C7B59A] transition"
              >
                FAQs
              </Link>

              <Link
                href="/terms-and-conditions"
                className="hover:text-[#C7B59A] transition"
              >
                Terms & Conditions
              </Link>

              <Link
                href="/careers"
                className="hover:text-[#C7B59A] transition"
              >
                Careers
              </Link>

            </div>

          </div>

        </div>

      </section>

      {/* COPYRIGHT */}

      <section className="bg-[#F3F3F3] py-6">

        <div className="
max-w-7xl
mx-auto
px-6
md:px-10
lg:px-20
flex
flex-col
md:flex-row
items-center
justify-between
gap-3
text-center
md:text-left
">

          <p className="text-gray-700 text-sm md:text-base">
            {website.footer.copyright}
          </p>

         <p className="text-gray-500 text-sm md:text-base">
            Premium Cleaning Solutions
          </p>

        </div>

      </section>

    </footer>

  );

}