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
  const [mobileServicesOpen, setMobileServicesOpen] =
  useState(false);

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

      <div className="h-10 flex items-center justify-between text-[11px] md:text-sm">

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

       <div className="flex items-center gap-3 md:gap-5 ml-auto">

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

      <div className="h-20 lg:h-24 flex items-center justify-between">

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
  className="w-[170px] md:w-[200px] lg:w-[220px] h-auto"
/>
        </Link>

{/* Desktop Navigation */}

<nav className="hidden lg:flex items-center gap-10 text-[#2B2B2B] font-medium">

  <Link
    href="/"
    className="relative hover:text-[#B08D57] transition-colors after:absolute after:left-0 after:-bottom-2 after:h-[2px] after:w-0 after:bg-[#B08D57] hover:after:w-full after:transition-all"
  >
    Home
  </Link>

  <Link
    href="/about"
    className="relative hover:text-[#B08D57] transition-colors after:absolute after:left-0 after:-bottom-2 after:h-[2px] after:w-0 after:bg-[#B08D57] hover:after:w-full after:transition-all"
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

        <div className="w-80 bg-white rounded-3xl shadow-2xl border border-gray-100 py-5">

          {services.length > 0 ? (

            services.map((service) => (

              <Link
                key={service._id}
                href={`/services/${service.slug}`}
                className="block px-6 py-2 text-[15px] hover:bg-[#F8F6F2] hover:text-[#B08D57] transition"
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
    className="relative hover:text-[#B08D57] transition-colors after:absolute after:left-0 after:-bottom-2 after:h-[2px] after:w-0 after:bg-[#B08D57] hover:after:w-full after:transition-all"
  >
    Projects
  </Link>

  <Link
  href="/gallery"
  className="relative hover:text-[#B08D57] transition-colors after:absolute after:left-0 after:-bottom-2 after:h-[2px] after:w-0 after:bg-[#B08D57] hover:after:w-full after:transition-all"
>
  Gallery
</Link>

  <Link
    href="/testimonials"
    className="relative hover:text-[#B08D57] transition-colors after:absolute after:left-0 after:-bottom-2 after:h-[2px] after:w-0 after:bg-[#B08D57] hover:after:w-full after:transition-all"
  >
    Testimonials
  </Link>

  <Link
    href="/contact"
    className="relative hover:text-[#B08D57] transition-colors after:absolute after:left-0 after:-bottom-2 after:h-[2px] after:w-0 after:bg-[#B08D57] hover:after:w-full after:transition-all"
  >
    Contact
  </Link>

</nav>

{/* CTA */}

<div className="hidden lg:block">

  <Link href="/contact">

    <button className="bg-[#1C1C1C] hover:bg-[#B08D57] text-white px-9 py-3.5 rounded-full font-semibold transition-all duration-300 hover:shadow-xl hover:-translate-y-0.5">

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
<div className="fixed inset-0 top-[120px] bg-white z-40 overflow-y-auto lg:hidden">
<div className="px-6 py-6">

<div className="flex flex-col">

<Link
href="/"
onClick={() => setOpen(false)}
className="py-5 border-b border-gray-100 text-lg font-medium text-[#2B2B2B] hover:text-[#B08D57] transition-colors"
>
Home
</Link>

<Link
href="/about"
onClick={() => setOpen(false)}
className="py-5 border-b border-gray-100 text-lg font-medium text-[#2B2B2B] hover:text-[#B08D57] transition-colors"
>
About
</Link>

{/* SERVICES */}

<button
onClick={() =>
setMobileServicesOpen(!mobileServicesOpen)
}
className="flex items-center justify-between py-5 border-b border-gray-100 text-lg font-medium text-[#2B2B2B] hover:text-[#B08D57] transition-colors"
>

<span>Services</span>

<ChevronDown
size={18}
className={`transition-transform ${
mobileServicesOpen ? "rotate-180" : ""
}`}
/>

</button>

{mobileServicesOpen && (

<div className="pl-6 py-3 space-y-3 border-b bg-gray-50 rounded-lg">

{services.map((service) => (

<Link
key={service._id}
href={`/services/${service.slug}`}
className="block py-3 text-gray-700 hover:text-[#B08D57] transition"
onClick={() => {
setOpen(false);
setMobileServicesOpen(false);
}}
>

{service.title}

</Link>

))}

</div>

)}

<Link
href="/projects"
className="py-5 border-b border-gray-100 text-lg font-medium text-[#2B2B2B] hover:text-[#B08D57] transition-colors"
onClick={() => setOpen(false)}
>
Projects
</Link>

<Link
href="/gallery"
className="py-5 border-b border-gray-100 text-lg font-medium text-[#2B2B2B] hover:text-[#B08D57] transition-colors"
onClick={() => setOpen(false)}
>
Gallery
</Link>

<Link
href="/testimonials"
className="py-5 border-b border-gray-100 text-lg font-medium text-[#2B2B2B] hover:text-[#B08D57] transition-colors"
onClick={() => setOpen(false)}
>
Testimonials
</Link>

<Link
href="/contact"
className="py-5 border-b border-gray-100 text-lg font-medium text-[#2B2B2B] hover:text-[#B08D57] transition-colors"
onClick={() => setOpen(false)}
>
Contact
</Link>

<div className="mt-6">

<Link
href="/contact"
onClick={() => setOpen(false)}
>

<button className="w-full bg-[#1C1C1C] text-white py-4 rounded-full font-semibold hover:bg-[#B08D57] transition">

Get Free Quote

</button>

</Link>

</div>

</div>

</div>

</div>

)}
    </header>
  );
}