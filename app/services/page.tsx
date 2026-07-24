import Image from "next/image";
import Link from "next/link";
import { connectDB } from "@/lib/mongodb";
import Service from "@/models/Service";

export default async function ServicesPage() {
  await connectDB();

  const services = await Service.find().sort({
    createdAt: -1,
  });

  return (
    <main className="pt-40 pb-24 bg-[#F8F6F2]">

      {/* Hero */}

      <section className="text-center max-w-5xl mx-auto px-6">

        <span className="uppercase tracking-[4px] text-[#B08D57]">
          Professional Cleaning Services
        </span>

        <h1 className="mt-5 text-5xl md:text-6xl font-bold">
          Our Services
        </h1>

        <p className="mt-6 text-lg text-gray-600">
          We provide reliable residential,
          commercial and specialised cleaning
          services across Nigeria.
        </p>

      </section>

      {/* Services */}

      <section className="max-w-7xl mx-auto px-6 mt-24">

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {services.map((service: any) => (

            <div
              key={service._id}
              className="bg-white rounded-3xl shadow-lg overflow-hidden hover:shadow-xl transition"
            >

              <div className="relative h-72">

                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover"
                />

              </div>

              <div className="p-8">

                <h2 className="text-2xl font-bold">
                  {service.title}
                </h2>

                <p className="mt-4 text-gray-600">
                  {service.shortDescription}
                </p>

                <Link
                  href={`/services/${service.slug}`}
                  className="inline-block mt-8 bg-[#B08D57] text-white px-6 py-3 rounded-full"
                >
                  Learn More
                </Link>

              </div>

            </div>

          ))}

        </div>

      </section>

    </main>
  );
}