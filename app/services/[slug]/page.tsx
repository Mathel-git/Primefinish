import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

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

if (!service) {
  notFound();
}
  return (
    <main className="pt-40 pb-24 bg-white">

      {/* Hero */}

      <section className="max-w-7xl mx-auto px-6 lg:px-20">

        <div className="relative h-[500px] rounded-3xl overflow-hidden">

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
        </div>

      </section>

      {/* Content */}

      <section className="max-w-5xl mx-auto px-6 lg:px-10 mt-16">

        <p className="uppercase tracking-[3px] text-[#8BC34A] font-semibold">
          PrimeFinish Services
        </p>

        <h1 className="mt-3 text-5xl font-bold text-[#1F1F1F]">
          {service.title}
        </h1>

        <p className="mt-6 text-xl text-gray-600 leading-8">
          {service.shortDescription}
        </p>

        <div className="mt-12 border-t pt-10">

          <h2 className="text-3xl font-bold mb-6">
            Service Overview
          </h2>

          <div className="prose prose-lg max-w-none text-gray-700 whitespace-pre-line">
  {service.description && service.description.trim() !== ""
    ? service.description
    : "Professional cleaning service delivered by PrimeFinish Services. Contact us today for a free quote and customized cleaning solution."}
</div>
          </div>

      </section>

      {/* CTA */}

      <section className="mt-24">

        <div className="max-w-5xl mx-auto bg-[#0F4C81] rounded-3xl text-center py-16 px-8">

          <h2 className="text-4xl font-bold text-white">
            Need This Service?
          </h2>

          <p className="mt-4 text-blue-100 text-lg">
            Let PrimeFinish Services deliver professional cleaning
            solutions tailored to your needs.
          </p>

          <Link
            href="/contact"
            className="inline-block mt-8 bg-[#8BC34A] hover:bg-[#77a53d] text-white px-8 py-4 rounded-full font-semibold transition"
          >
            Request a Free Quote
          </Link>

        </div>

      </section>

    </main>
  );
}