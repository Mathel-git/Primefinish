"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";

interface FAQ {
  question: string;
  answer: string;
}

interface Props {
  faqs: FAQ[];
}

export default function ServiceFAQ({ faqs }: Props) {
  const [active, setActive] = useState<number | null>(0);

  function toggle(index: number) {
    setActive(active === index ? null : index);
  }

  return (
    <div className="space-y-4 md:space-y-5 lg:space-y-6">
      {faqs.map((faq, index) => (
        <div
          key={index}
          className="bg-white rounded-2xl border border-gray-200 overflow-hidden transition-all duration-300"
        >
          <button
            onClick={() => toggle(index)}
            className="flex items-center justify-between p-4 md:p-6 text-left"
          >
            <span className="text-base md:text-lg font-semibold text-[#1C1C1C] pr-4 md:pr-6 leading-7">
              {faq.question}
            </span>

            {active === index ? (
              <Minus
                className="text-[#C7B59A] flex-shrink-0"
                size={20}
              />
            ) : (
              <Plus
                className="text-[#C7B59A] flex-shrink-0"
                size={20}
              />
            )}
          </button>

          <div
            className={`grid transition-all duration-300 ${
              active === index
                ? "grid-rows-[1fr]"
                : "grid-rows-[0fr]"
            }`}
          >
            <div className="overflow-hidden">
              <div className="px-4 md:px-6 pb-4 md:pb-6 text-gray-600 text-sm md:text-base leading-7 md:leading-8">
                {faq.answer}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}