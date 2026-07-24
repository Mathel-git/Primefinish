import Image from "next/image";
import { connectDB } from "@/lib/mongodb";
import Testimonial from "@/models/Testimonial";
import { Star } from "lucide-react";

export default async function TestimonialsPage() {
  await connectDB();

  const testimonials = await Testimonial.find()
    .sort({ createdAt: -1 })
    .lean();

  return (
    <main className="pt-40 pb-24 bg-[#F8F6F2]">

      {/* Hero */}

      <section className="text-center max-w-4xl mx-auto px-6">

        <span className="uppercase tracking-[4px] text-[#B08D57] font-semibold">
          Testimonials
        </span>

        <h1 className="mt-6 text-5xl md:text-6xl font-bold text-[#1C1C1C]">
          What Our Clients Say
        </h1>

        <p className="mt-6 text-lg text-gray-600">
          We take pride in delivering exceptional cleaning
          services that exceed expectations.
        </p>

      </section>

      {/* Testimonials */}

      <section className="max-w-7xl mx-auto mt-20 px-6 md:px-10 lg:px-20">

        {testimonials.length === 0 ? (

          <div className="text-center py-24">

            <h2 className="text-3xl font-bold">
              No testimonials yet.
            </h2>

          </div>

        ) : (

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

            {testimonials.map((item: any) => (

              <div
                key={item._id.toString()}
                className="bg-white rounded-3xl shadow-lg p-8 hover:shadow-xl transition"
              >

                <div className="flex items-center gap-4">

                  <Image
                    src={item.image}
                    alt={item.name}
                    width={70}
                    height={70}
                    style={{ height: "auto" }}
                    className="rounded-full object-cover"
                  />

                  <div>

                    <h3 className="font-bold text-lg">
                      {item.name}
                    </h3>

                    <p className="text-gray-500">
                      {item.role}
                    </p>

                  </div>

                </div>

                <div className="flex mt-5">

                  {Array.from({
                    length: item.rating || 5,
                  }).map((_, index) => (

                    <Star
                      key={index}
                      size={18}
                      className="fill-yellow-500 text-yellow-500"
                    />

                  ))}

                </div>

                <p className="mt-6 text-gray-600 leading-8 italic">
                  "{item.review}"
                </p>

              </div>

            ))}

          </div>

        )}

      </section>

    </main>
  );
}