export default function ServicePolicyPage() {
  return (
    <main className="pt-40 pb-24 bg-white min-h-screen">
      <div className="max-w-5xl mx-auto px-6 md:px-10">

        {/* HEADER */}
        <div className="text-center">

          <span className="uppercase tracking-[4px] text-[#C7B59A] font-medium">
            Company Policy
          </span>

          <h1 className="mt-4 text-5xl md:text-6xl font-bold text-[#1F1F1F]">
            Service Policy
          </h1>

          <p className="mt-6 text-lg text-gray-600">
            Our commitment to professionalism, quality service,
            and customer satisfaction.
          </p>

        </div>

        {/* CONTENT */}
        <div className="mt-20 space-y-14">

          <section>
            <h2 className="text-3xl font-bold text-[#1F1F1F] mb-5">
              1. Booking Policy
            </h2>

            <p className="text-gray-600 leading-relaxed">
              All bookings are subject to availability.
              Customers are encouraged to schedule services
              in advance to secure their preferred date and
              time. Booking confirmations will be provided
              through phone, email, or other agreed channels.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-[#1F1F1F] mb-5">
              2. Service Quality
            </h2>

            <p className="text-gray-600 leading-relaxed">
              PrimeFinish Services is committed to delivering
              exceptional cleaning solutions. Our team follows
              strict operational procedures to ensure consistent,
              professional, and high-quality results for every
              client.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-[#1F1F1F] mb-5">
              3. Access to Property
            </h2>

            <p className="text-gray-600 leading-relaxed">
              Clients must provide safe and reasonable access
              to the property during scheduled service periods.
              Delays caused by restricted access may affect
              service completion times.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-[#1F1F1F] mb-5">
              4. Health & Safety
            </h2>

            <p className="text-gray-600 leading-relaxed">
              Our staff are trained to follow safety guidelines
              while using cleaning equipment and products.
              Clients are expected to disclose any known hazards
              or special conditions before service begins.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-[#1F1F1F] mb-5">
              5. Cancellation & Rescheduling
            </h2>

            <p className="text-gray-600 leading-relaxed">
              Clients may reschedule appointments by notifying
              us at least 24 hours before the scheduled service.
              Repeated late cancellations may affect future
              booking availability.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-[#1F1F1F] mb-5">
              6. Customer Satisfaction
            </h2>

            <p className="text-gray-600 leading-relaxed">
              If you are not satisfied with any aspect of our
              service, please contact us within 24 hours. We
              will review the concern and take appropriate
              corrective action where necessary.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-[#1F1F1F] mb-5">
              7. Payment Terms
            </h2>

            <p className="text-gray-600 leading-relaxed">
              Payment is due according to the agreed quotation
              and service arrangement. Additional services
              requested outside the original scope may incur
              extra charges.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-[#1F1F1F] mb-5">
              8. Environmental Responsibility
            </h2>

            <p className="text-gray-600 leading-relaxed">
              PrimeFinish Services promotes environmentally
              responsible cleaning practices whenever possible,
              using products and methods designed to reduce
              environmental impact.
            </p>
          </section>

        </div>

        {/* CTA */}
        <div className="mt-24 bg-[#3F3B38] rounded-3xl p-10 text-center">

          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Questions About Our Policies?
          </h2>

          <p className="mt-4 text-white/80">
            Contact our team for clarification regarding any
            service policy or booking requirement.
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