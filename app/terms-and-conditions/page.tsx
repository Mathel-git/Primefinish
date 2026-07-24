export default function TermsAndConditionsPage() {
  return (
    <main className="pt-40 pb-24 bg-white min-h-screen">
      <div className="max-w-5xl mx-auto px-6 md:px-10">

        {/* HEADER */}
        <div className="text-center">

          <span className="uppercase tracking-[4px] text-[#C7B59A] font-medium">
            Legal Information
          </span>

          <h1 className="mt-4 text-5xl md:text-6xl font-bold text-[#1F1F1F]">
            Terms & Conditions
          </h1>

          <p className="mt-6 text-lg text-gray-600">
            Please read these terms carefully before using
            PrimeFinish Services.
          </p>

        </div>

        {/* CONTENT */}
        <div className="mt-20 space-y-14">

          <section>
            <h2 className="text-3xl font-bold mb-5 text-[#1F1F1F]">
              1. Acceptance of Terms
            </h2>

            <p className="text-gray-600 leading-relaxed">
              By booking, requesting, or using any service
              provided by PrimeFinish Services, you agree to
              comply with these Terms and Conditions. If you do
              not agree with any part of these terms, please do
              not use our services.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-bold mb-5 text-[#1F1F1F]">
              2. Scope of Services
            </h2>

            <p className="text-gray-600 leading-relaxed">
              PrimeFinish Services provides professional
              residential, commercial, office, upholstery,
              move-in/move-out, post-construction cleaning, and
              fumigation services. The exact scope of work will
              be outlined in the agreed quotation or service
              proposal.
            </p>
          </section>
]
          <section>
            <h2 className="text-3xl font-bold mb-5 text-[#1F1F1F]">
              3. Pricing & Payments
            </h2>

            <p className="text-gray-600 leading-relaxed">
              All service fees will be communicated before work
              begins. Payments are due according to the agreed
              terms. Additional requests outside the original
              service scope may attract extra charges.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-bold mb-5 text-[#1F1F1F]">
              4. Client Responsibilities
            </h2>

            <p className="text-gray-600 leading-relaxed">
              Clients are responsible for providing accurate
              information, safe access to the premises, and
              notifying our team of any special conditions,
              hazards, or requirements before service begins.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-bold mb-5 text-[#1F1F1F]">
              5. Cancellation Policy
            </h2>

            <p className="text-gray-600 leading-relaxed">
              Appointments may be cancelled or rescheduled with
              at least 24 hours' notice. Repeated last-minute
              cancellations may affect future bookings.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-bold mb-5 text-[#1F1F1F]">
              6. Limitation of Liability
            </h2>

            <p className="text-gray-600 leading-relaxed">
              PrimeFinish Services will take every reasonable
              precaution to protect client property. However,
              we shall not be liable for losses resulting from
              pre-existing damage, structural defects, or
              circumstances beyond our control.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-bold mb-5 text-[#1F1F1F]">
              7. Satisfaction Guarantee
            </h2>

            <p className="text-gray-600 leading-relaxed">
              Customer satisfaction is important to us. Any
              concerns regarding completed services should be
              reported within 24 hours of service completion so
              they can be reviewed and addressed appropriately.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-bold mb-5 text-[#1F1F1F]">
              8. Intellectual Property
            </h2>

            <p className="text-gray-600 leading-relaxed">
              All website content, branding materials, logos,
              graphics, and service descriptions belong to
              PrimeFinish Services and may not be copied,
              reproduced, or distributed without permission.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-bold mb-5 text-[#1F1F1F]">
              9. Privacy & Confidentiality
            </h2>

            <p className="text-gray-600 leading-relaxed">
              Client information provided during inquiries,
              bookings, or service delivery will be treated
              confidentially and used only for business and
              operational purposes.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-bold mb-5 text-[#1F1F1F]">
              10. Amendments
            </h2>

            <p className="text-gray-600 leading-relaxed">
              PrimeFinish Services reserves the right to update
              these Terms and Conditions at any time. Any
              changes will be reflected on this page.
            </p>
          </section>

        </div>

        {/* CTA */}
        <div className="mt-24 bg-[#3F3B38] rounded-3xl p-10 text-center">

          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Need More Information?
          </h2>

          <p className="mt-4 text-white/80">
            Contact our team if you have questions regarding
            these Terms & Conditions.
          </p>

          <a
            href="/contact"
            className="inline-block mt-8 bg-[#C7B59A] text-white px-10 py-4 rounded-full font-semibold hover:bg-[#b7a284] transition"
          >
            Contact Us
          </a>

        </div>

      </div>
    </main>
  );
}