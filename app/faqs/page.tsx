"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "What cleaning services do you provide?",
    answer:
      "We provide Residential Cleaning, Office Cleaning, Fumigation, Move-In Cleaning, Upholstery Cleaning, and Post-Construction Cleaning services tailored to homes and businesses.",
  },
  {
    question: "Do I need to provide cleaning supplies?",
    answer:
      "No. Our team arrives fully equipped with professional cleaning products and equipment to deliver outstanding results.",
  },
  {
    question: "How can I book a cleaning service?",
    answer:
      "You can book through our contact page, request a free quote online, or call our customer service team directly.",
  },
  {
    question: "Do you offer one-time and recurring cleaning?",
    answer:
      "Yes. We offer one-time cleaning, weekly, bi-weekly, and monthly maintenance plans depending on your needs.",
  },
  {
    question: "Are your cleaning products safe?",
    answer:
      "Yes. We use high-quality and environmentally responsible products that are safe for families, pets, and workplaces.",
  },
  {
    question: "What areas do you serve?",
    answer:
      "We currently serve residential and commercial clients across Awka and surrounding areas, with plans to expand our service coverage.",
  },
  {
    question: "How long does a cleaning session take?",
    answer:
      "The duration depends on the size of the property and the service selected. We provide estimated timelines during booking.",
  },
  {
    question: "Can I reschedule my appointment?",
    answer:
      "Absolutely. Simply contact us at least 24 hours before your scheduled appointment and we will arrange a new date.",
  },
];

export default function FAQsPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <main className="pt-40 pb-24 bg-white min-h-screen">
      <div className="max-w-5xl mx-auto px-6 md:px-10">

        {/* PAGE HEADER */}
        <div className="text-center mb-16">
          <span className="uppercase tracking-[4px] text-[#C7B59A] font-medium">
            Support Center
          </span>

          <h1 className="mt-4 text-5xl md:text-6xl font-bold text-[#1F1F1F]">
            Frequently Asked Questions
          </h1>

          <p className="mt-6 text-gray-600 max-w-3xl mx-auto text-lg">
            Find answers to the most common questions about our
            cleaning services, booking process, and service policies.
          </p>
        </div>

        {/* FAQ ITEMS */}
        <div className="space-y-4">

          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border border-gray-200 rounded-2xl overflow-hidden"
            >
              <button
                onClick={() =>
                  setOpenIndex(
                    openIndex === index ? null : index
                  )
                }
                className="w-full flex items-center justify-between px-8 py-6 text-left bg-white hover:bg-gray-50 transition"
              >
                <span className="font-semibold text-lg text-[#1F1F1F]">
                  {faq.question}
                </span>

                <ChevronDown
                  className={`transition duration-300 ${
                    openIndex === index
                      ? "rotate-180"
                      : ""
                  }`}
                />
              </button>

              {openIndex === index && (
                <div className="px-8 pb-6 text-gray-600 leading-relaxed">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}

        </div>

        {/* CTA */}
        <div className="mt-20 bg-[#3F3B38] rounded-3xl p-10 md:p-14 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Still Have Questions?
          </h2>

          <p className="mt-4 text-white/80 max-w-2xl mx-auto">
            Our team is available to answer your questions and
            help you choose the perfect cleaning solution.
          </p>

          <a
            href="/contact"
            className="inline-block mt-8 bg-[#C7B59A] text-white px-10 py-4 rounded-full font-semibold hover:bg-[#b6a181] transition"
          >
            Contact Us
          </a>
        </div>

      </div>
    </main>
  );
}