"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "How much do your cleaning services cost?",
    answer:
      "Our pricing depends on the type of cleaning service, property size, and frequency. Contact us for a free personalized quote.",
  },
  {
    question: "Do you provide cleaning supplies and equipment?",
    answer:
      "Yes. Our team arrives fully equipped with professional cleaning products and tools to deliver outstanding results.",
  },
  {
    question: "Are your cleaners insured and trained?",
    answer:
      "Absolutely. Every member of our team is professionally trained, vetted, and insured for your peace of mind.",
  },
  {
    question: "Can I schedule recurring cleaning services?",
    answer:
      "Yes. We offer weekly, bi-weekly, monthly, and custom recurring cleaning plans for homes and businesses.",
  },
  {
    question: "Do you clean offices and commercial properties?",
    answer:
      "Yes. We provide commercial cleaning solutions for offices, retail stores, schools, and other business facilities.",
  },
  {
    question: "Which areas do you serve?",
    answer:
      "PrimeFinish Services currently serves residential and commercial clients across our service locations. Contact us to confirm coverage in your area.",
  },
];

export default function FAQ() {
  const [active, setActive] = useState<number | null>(0);

  return (
    <section className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-6 lg:px-20">

        <div className="text-center">
          <span className="text-[#8BC34A] uppercase tracking-widest text-sm font-semibold">
            Frequently Asked Questions
          </span>

          <h2 className="mt-4 text-4xl lg:text-5xl font-bold text-[#222]">
            Got Questions?
          </h2>

          <p className="mt-5 text-gray-600">
            Everything you need to know about our cleaning services.
          </p>
        </div>

        <div className="mt-14 space-y-4">

          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border border-gray-200 rounded-2xl overflow-hidden"
            >
              <button
                onClick={() =>
                  setActive(active === index ? null : index)
                }
                className="w-full flex items-center justify-between px-6 py-5 text-left bg-white hover:bg-gray-50 transition"
              >
                <span className="font-semibold text-[#222]">
                  {faq.question}
                </span>

                <ChevronDown
                  className={`transition-transform ${
                    active === index ? "rotate-180" : ""
                  }`}
                />
              </button>

              {active === index && (
                <div className="px-6 pb-6 text-gray-600 leading-relaxed">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}