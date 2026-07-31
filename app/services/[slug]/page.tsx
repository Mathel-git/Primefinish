import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ServiceFAQ from "@/components/ServiceFAQ";
import {
  CheckCircle,
  ShieldCheck,
  Sparkles,
  Clock,
  PhoneCall,
  CalendarDays,
  ClipboardCheck,
  Smile,
} from "lucide-react";

import { connectDB } from "@/lib/mongodb";
import Service from "@/models/Service";

interface Props {
  params: Promise<{
    slug: string;
  }>;
}

export default async function ServiceDetails({
  params,
}: Props) {
  await connectDB();

  const { slug } = await params;

  const service = await Service.findOne({ slug }).lean();

  const processIcons = [
  PhoneCall,
  CalendarDays,
  Sparkles,
  ClipboardCheck,
  Smile,
];

  if (!service) {
    notFound();
  }

  return (
    <main className="bg-white">
      {/* HERO */}
      <section className="relative h-[70vh] min-h-[500px] flex items-center justify-center overflow-hidden">
        <Image
          src={
            service.image && service.image.trim() !== ""
              ? service.image
              : "/images/service-placeholder.jpg"
          }
          alt={service.title}
          fill
          priority
          className="object-cover"
        />

        <div className="absolute inset-0 bg-black/55" />

        <div className="relative z-10 text-center text-white px-6 max-w-4xl">
          <p className="uppercase tracking-[4px] text-[#C7B59A] font-semibold text-sm">
            PrimeFinish Services
          </p>

          <h1 className="mt-5 text-5xl md:text-6xl font-bold leading-tight">
            {service.title}
          </h1>

          <p className="mt-6 text-lg md:text-xl text-white/90 leading-8">
            {service.shortDescription}
          </p>

          <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
            <Link
              href="/booking"
              className="bg-[#1C1C1C] hover:bg-[#B08D57] text-white px-8 py-4 rounded-full font-semibold transition"
            >
              Book This Service
            </Link>

            <Link
              href="/contact"
              className="border border-white text-white hover:bg-white hover:text-[#1C1C1C] px-8 py-4 rounded-full font-semibold transition"
            >
              Get Free Quote
            </Link>
          </div>
        </div>
      </section>

      {/* OVERVIEW */}
      <section className="py-24">
        <div className="max-w-5xl mx-auto px-6 lg:px-10">
          <div className="text-center">
            <span className="uppercase tracking-[4px] text-[#C7B59A] font-semibold text-sm">
              Service Overview
            </span>

            <h2 className="mt-5 text-4xl md:text-5xl font-bold text-[#1C1C1C]">
              Professional {service.title}
            </h2>
          </div>

          <div className="mt-10 prose prose-lg max-w-none text-gray-700 whitespace-pre-line leading-8">
            {service.description && service.description.trim() !== ""
              ? service.description
              : "Professional cleaning service delivered by PrimeFinish Services. Contact us today for a free quote and customized cleaning solution."}
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      {service.benefits && service.benefits.length > 0 && (
        <section className="py-24 bg-[#F8F7F4]">
          <div className="max-w-6xl mx-auto px-6 lg:px-10">
            <div className="text-center max-w-3xl mx-auto">
              <span className="uppercase tracking-[4px] text-[#C7B59A] font-semibold text-sm">
                Why Choose PrimeFinish
              </span>

              <h2 className="mt-5 text-4xl md:text-5xl font-bold text-[#1C1C1C]">
                Benefits Of Our {service.title}
              </h2>

              <p className="mt-6 text-gray-600 leading-8">
                We combine experienced professionals, modern equipment and
                customer-focused service to deliver exceptional results.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mt-16">
              {service.benefits.map((benefit: string, index: number) => (
                <div
                  key={index}
                  className="flex items-start gap-4 bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition"
                >
                  <CheckCircle className="text-[#C7B59A] mt-1" size={24} />
                  <p className="text-gray-700 leading-7">{benefit}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* WHAT'S INCLUDED */}
      {service.includes && service.includes.length > 0 && (
        <section className="py-24">
          <div className="max-w-6xl mx-auto px-6 lg:px-10">
            <div className="text-center max-w-3xl mx-auto">
              <span className="uppercase tracking-[4px] text-[#C7B59A] font-semibold text-sm">
                What's Included
              </span>

              <h2 className="mt-5 text-4xl md:text-5xl font-bold text-[#1C1C1C]">
                What We Take Care Of
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mt-16">
              {service.includes.map((item: string, index: number) => (
                <div
                  key={index}
                  className="flex items-center gap-4 bg-[#F8F7F4] rounded-2xl p-5"
                >
                  <CheckCircle className="text-[#C7B59A]" size={22} />
                  <span className="text-gray-700 font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* PROCESS */}

{service.process && service.process.length > 0 && (

<section className="py-24 bg-[#F8F7F4]">

<div className="max-w-7xl mx-auto px-6 lg:px-20">

<div className="text-center max-w-3xl mx-auto">

<span className="uppercase tracking-[4px] text-[#C7B59A] font-semibold text-sm">
Our Process
</span>

<h2 className="mt-5 text-4xl md:text-5xl font-bold text-[#1C1C1C]">
How It Works
</h2>

<p className="mt-6 text-gray-600 leading-8">
From your first enquiry to the final inspection,
our process is designed to be simple,
efficient and stress-free.
</p>

</div>

<div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8 mt-20">

{service.process.map((step: string, index: number) => {

const Icon =
processIcons[index] || CheckCircle;

return (

<div
key={index}
className="relative text-center"
>

<div className="w-20 h-20 rounded-full bg-white shadow-lg mx-auto flex items-center justify-center">

<Icon
size={34}
className="text-[#C7B59A]"
/>

</div>

{index < service.process.length - 1 && (

<div className="hidden lg:block absolute top-10 left-[60%] w-full border-t-2 border-dashed border-[#D8C3A5]" />

)}

<div className="mt-8">

<div className="text-sm font-semibold text-[#C7B59A] tracking-widest">

STEP {index + 1}

</div>

<h3 className="mt-3 text-xl font-bold text-[#1C1C1C]">

{step}

</h3>

</div>

</div>

);

})}

</div>

</div>

</section>

)}

      {/* TRUST SECTION */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-6 lg:px-10">
          <div className="bg-[#0F4C81] rounded-[32px] p-10 md:p-16 text-white">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <span className="uppercase tracking-[4px] text-white/80 font-semibold text-sm">
                  Trusted Service
                </span>

                <h2 className="mt-5 text-4xl md:text-5xl font-bold leading-tight">
                  Why Customers Trust PrimeFinish
                </h2>

                <p className="mt-6 text-white/85 leading-8 text-lg">
                  We combine professional training, quality equipment and
                  customer-focused service to deliver consistent cleaning
                  results every time.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="bg-white/10 rounded-2xl p-6">
                  <ShieldCheck size={28} className="text-white" />
                  <h3 className="mt-4 text-xl font-semibold">
                    Trusted Professionals
                  </h3>
                  <p className="mt-2 text-white/80 text-sm leading-6">
                    Experienced cleaners committed to quality and reliability.
                  </p>
                </div>

                <div className="bg-white/10 rounded-2xl p-6">
                  <Sparkles size={28} className="text-white" />
                  <h3 className="mt-4 text-xl font-semibold">
                    Premium Equipment
                  </h3>
                  <p className="mt-2 text-white/80 text-sm leading-6">
                    Modern tools and products for exceptional cleaning results.
                  </p>
                </div>

                <div className="bg-white/10 rounded-2xl p-6">
                  <Clock size={28} className="text-white" />
                  <h3 className="mt-4 text-xl font-semibold">
                    Flexible Scheduling
                  </h3>
                  <p className="mt-2 text-white/80 text-sm leading-6">
                    Convenient appointment times that fit your lifestyle.
                  </p>
                </div>

                <div className="bg-white/10 rounded-2xl p-6">
                  <CheckCircle size={28} className="text-white" />
                  <h3 className="mt-4 text-xl font-semibold">
                    Satisfaction Guaranteed
                  </h3>
                  <p className="mt-2 text-white/80 text-sm leading-6">
                    We stand behind our work and aim to exceed expectations.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

     {/* FAQ */}

{service.faqs && service.faqs.length > 0 && (

<section className="py-24 bg-[#F8F7F4]">

<div className="max-w-4xl mx-auto px-6 lg:px-10">

<div className="text-center mb-16">

<span className="uppercase tracking-[4px] text-[#C7B59A] font-semibold text-sm">

FAQs

</span>

<h2 className="mt-5 text-4xl md:text-5xl font-bold text-[#1C1C1C]">

Frequently Asked Questions

</h2>

<p className="mt-6 text-gray-600 leading-8">

Find answers to the questions we are most commonly asked about this service.

</p>

</div>

<ServiceFAQ faqs={service.faqs} />

</div>

</section>

)}

      {/* CTA */}
      <section className="py-24">
        <div className="max-w-5xl mx-auto px-6">
          <div className="bg-[#0F4C81] rounded-[32px] text-center py-16 px-8 md:px-12">
            <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight">
              Ready To Experience Professional Cleaning?
            </h2>

            <p className="mt-6 text-blue-100 text-lg leading-8 max-w-3xl mx-auto">
              Let Primefinish deliver exceptional cleaning solutions
              tailored to your home or business. Get in touch today for a free
              quote and personalised service.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
              <Link
                href="/booking"
                className="bg-white text-[#0F4C81] hover:bg-[#F5F5F5] px-8 py-4 rounded-full font-semibold transition"
              >
                Book This Service
              </Link>

              <Link
                href="/contact"
                className="border border-white text-white hover:bg-white hover:text-[#0F4C81] px-8 py-4 rounded-full font-semibold transition"
              >
                Request Free Quote
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}