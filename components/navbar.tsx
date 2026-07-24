"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Menu,
  X,
  Phone,
  Mail,
  ChevronDown,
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
  };

  social: {
  facebook: string;
  instagram: string;
  linkedin: string;
  twitter: string;
  tiktok: string;
};
}

interface Service {
  _id: string;
  title: string;
  slug: string;
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  const [website, setWebsite] =
    useState<WebsiteData | null>(null);

  const [services, setServices] =
    useState<Service[]>([]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    window.addEventListener(
      "scroll",
      handleScroll
    );

    return () =>
      window.removeEventListener(
        "scroll",
        handleScroll
      );
  }, []);

  useEffect(() => {
    async function loadData() {
      try {
        const [websiteRes, servicesRes] =
          await Promise.all([
            fetch("/api/website"),
            fetch("/api/services"),
          ]);

        const websiteJson =
          await websiteRes.json();

        const servicesJson =
          await servicesRes.json();

        if (websiteJson.success) {
          setWebsite(websiteJson.data);
        }

        if (servicesJson.success) {
          setServices(servicesJson.data);
        }
      } catch (err) {
        console.error(err);
      }
    }

    loadData();
  }, []);

  if (!website) return null;
return (

  <header className="fixed top-0 left-0 w-full z-50">

  {/* TOP BAR */}

  <div className="bg-[#3F3B38] text-white">

    <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-20">

      <div className="h-10 flex items-center justify-between text-xs md:text-sm">

        <div className="hidden md:flex items-center gap-6">

          <div className="flex items-center gap-2">

            <Phone size={14} />

            <span>
              {website.contact.phone || "+234 XXX XXX XXXX"}
            </span>

          </div>

          <div className="flex items-center gap-2">

            <Mail size={14} />

            <span>
              {website.contact.email || "info@primefinishservices.com"}
            </span>

          </div>

        </div>

       <div className="flex items-center gap-5 ml-auto">

  {website.social.facebook && (
    <a
      href={website.social.facebook}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Facebook"
      className="hover:text-[#B08D57] hover:scale-110 transition-all duration-300"
    >
      <FaFacebookF size={16} />
    </a>
  )}

  {website.social.instagram && (
    <a
      href={website.social.instagram}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Instagram"
      className="hover:text-[#B08D57] hover:scale-110 transition-all duration-300"
    >
      <FaInstagram size={17} />
    </a>
  )}

  {website.social.tiktok && (
    <a
      href={website.social.tiktok}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="TikTok"
      className="hover:text-[#B08D57] hover:scale-110 transition-all duration-300"
    >
      <FaTiktok size={16} />
    </a>
  )}

</div>

        </div>

      </div>

    </div>

  {/* MAIN NAVBAR */}

  <div
    className={`bg-white transition-all duration-300 ${
      scrolled ? "shadow-lg" : "shadow-sm"
    }`}
  >

    <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-20">

      <div className="h-24 flex items-center justify-between">

        {/* LOGO */}

        <Link
          href="/"
          className="flex items-center"
        >

   <Image
  src={website.logo || "/images/Primefinish-logo.png"}
  alt={website.companyName || "PrimeFinish Services"}
  width={220}
  height={77}
  priority
/>

        </Link>

{/* Desktop Navigation */}

<nav className="hidden lg:flex items-center gap-10 text-[#2B2B2B] font-medium">

  <Link
    href="/"
    className="hover:text-[#B08D57] transition-colors"
  >
    Home
  </Link>

  <Link
    href="/about"
    className="hover:text-[#B08D57] transition-colors"
  >
    About
  </Link>

  {/* SERVICES */}

  <div
    className="relative"
    onMouseEnter={() => setServicesOpen(true)}
    onMouseLeave={() => setServicesOpen(false)}
  >

    <button className="flex items-center gap-2 hover:text-[#B08D57] transition-colors">

      Services

      <ChevronDown
        size={16}
        className={`transition-transform ${
          servicesOpen ? "rotate-180" : ""
        }`}
      />

    </button>

    {servicesOpen && (

      <div className="absolute top-full left-0 pt-4 z-50">

        <div className="w-72 bg-white rounded-2xl shadow-2xl border border-gray-100 py-4">

          {services.length > 0 ? (

            services.map((service) => (

              <Link
                key={service._id}
                href={`/services/${service.slug}`}
                className="block px-6 py-3 text-sm text-gray-700 hover:bg-[#F8F6F2] hover:text-[#B08D57] transition"
                onClick={() => setServicesOpen(false)}
              >
                {service.title}
              </Link>

            ))

          ) : (

            <div className="px-6 py-3 text-sm text-gray-500">
              No services available
            </div>

          )}

        </div>

      </div>

    )}

  </div>

  <Link
    href="/projects"
    className="hover:text-[#B08D57] transition-colors"
  >
    Projects
  </Link>

  <Link
  href="/gallery"
  className="hover:text-[#B08D57] transition-colors"
>
  Gallery
</Link>

  <Link
    href="/testimonials"
    className="hover:text-[#B08D57] transition-colors"
  >
    Testimonials
  </Link>

  <Link
    href="/contact"
    className="hover:text-[#B08D57] transition-colors"
  >
    Contact
  </Link>

</nav>

{/* CTA */}

<div className="hidden lg:block">

  <Link href="/contact">

    <button className="bg-[#1C1C1C] hover:bg-[#B08D57] text-white px-8 py-3 rounded-full transition duration-300">

      Get Free Quote

    </button>

  </Link>

</div>
            {/* Mobile */}

            <button
              className="lg:hidden"
              onClick={() =>
                setOpen(!open)
              }
            >
              {open ? (
                <X size={28} />
              ) : (
                <Menu size={28} />
              )}
            </button>

          </div>

        </div>

      </div>

      {/* MOBILE MENU */}

      {open && (

        <div className="lg:hidden bg-white shadow-lg">

          <div className="p-6 space-y-5">

            <Link href="/">Home</Link>

            <Link href="/about">
              About
            </Link>

            <Link href="/services">
              Services
            </Link>

            <Link href="/projects">
              Projects
            </Link>

            <Link href="/gallery">
              Gallery
            </Link>

            <Link href="/testimonials">
              Testimonials
            </Link>

            <Link href="/contact">
              Contact
            </Link>

            <Link href="/contact">

              <button className="w-full bg-[#1C1C1C] hover:bg-[#B08D57] text-white py-3 rounded-full">

                Get Free Quote

              </button>

            </Link>

          </div>

        </div>

      )}

    </header>
  );
}