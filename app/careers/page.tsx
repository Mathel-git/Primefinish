export default function CareersPage() {
  return (
    <main className="pt-40 pb-24 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-20">

        {/* HERO */}
        <div className="text-center max-w-4xl mx-auto">

          <span className="uppercase tracking-[4px] text-[#C7B59A] font-medium">
            Join Our Team
          </span>

          <h1 className="mt-4 text-5xl md:text-6xl font-bold text-[#1F1F1F]">
            Build Your Career With PrimeFinish Services
          </h1>

          <p className="mt-6 text-lg text-gray-600 leading-relaxed">
            We are always looking for passionate, hardworking,
            and customer-focused professionals who want to
            deliver exceptional cleaning services and create
            outstanding client experiences.
          </p>

        </div>

        {/* WHY WORK WITH US */}
        <section className="mt-24">

          <h2 className="text-4xl font-bold text-center text-[#1F1F1F]">
            Why Work With Us?
          </h2>

          <div className="grid md:grid-cols-3 gap-8 mt-14">

            <div className="bg-[#F8F8F8] p-8 rounded-2xl">
              <h3 className="text-2xl font-semibold mb-4">
                Growth Opportunities
              </h3>

              <p className="text-gray-600">
                We provide ongoing training and development to
                help our team members grow professionally.
              </p>
            </div>

            <div className="bg-[#F8F8F8] p-8 rounded-2xl">
              <h3 className="text-2xl font-semibold mb-4">
                Supportive Environment
              </h3>

              <p className="text-gray-600">
                Work alongside a team that values respect,
                collaboration, and excellence.
              </p>
            </div>

            <div className="bg-[#F8F8F8] p-8 rounded-2xl">
              <h3 className="text-2xl font-semibold mb-4">
                Competitive Benefits
              </h3>

              <p className="text-gray-600">
                Enjoy fair compensation and opportunities to
                build a rewarding long-term career.
              </p>
            </div>

          </div>

        </section>

        {/* OPEN POSITIONS */}
        <section className="mt-24">

          <h2 className="text-4xl font-bold text-center text-[#1F1F1F]">
            Current Opportunities
          </h2>

          <div className="mt-14 space-y-6">

            <div className="border border-gray-200 rounded-2xl p-8">
              <h3 className="text-2xl font-semibold">
                Cleaning Technician
              </h3>

              <p className="mt-3 text-gray-600">
                Responsible for delivering residential and
                commercial cleaning services while maintaining
                high standards of professionalism.
              </p>

              <p className="mt-4 text-sm text-gray-500">
                Full-Time • Awka, Nigeria
              </p>
            </div>

            <div className="border border-gray-200 rounded-2xl p-8">
              <h3 className="text-2xl font-semibold">
                Customer Service Representative
              </h3>

              <p className="mt-3 text-gray-600">
                Assist clients with bookings, inquiries,
                scheduling, and service coordination.
              </p>

              <p className="mt-4 text-sm text-gray-500">
                Full-Time • Awka, Nigeria
              </p>
            </div>

            <div className="border border-gray-200 rounded-2xl p-8">
              <h3 className="text-2xl font-semibold">
                Operations Supervisor
              </h3>

              <p className="mt-3 text-gray-600">
                Manage cleaning teams, oversee service quality,
                and ensure operational excellence.
              </p>

              <p className="mt-4 text-sm text-gray-500">
                Full-Time • Awka, Nigeria
              </p>
            </div>

          </div>

        </section>

        {/* APPLICATION FORM */}
        <section className="mt-24">

          <div className="bg-[#3F3B38] rounded-3xl p-10 md:p-14">

            <div className="max-w-3xl mx-auto">

              <h2 className="text-4xl font-bold text-white text-center">
                Apply Now
              </h2>

              <p className="mt-4 text-center text-white/80">
                Submit your information and our recruitment
                team will review your application.
              </p>

              <form className="mt-10 space-y-5">

                <input
                  type="text"
                  placeholder="Full Name"
                  className="w-full bg-white px-5 py-4 rounded-xl outline-none"
                />

                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full bg-white px-5 py-4 rounded-xl outline-none"
                />

                <input
                  type="tel"
                  placeholder="Phone Number"
                  className="w-full bg-white px-5 py-4 rounded-xl outline-none"
                />

                <select className="w-full bg-white px-5 py-4 rounded-xl outline-none">
                  <option>Select Position</option>
                  <option>Cleaning Technician</option>
                  <option>Customer Service Representative</option>
                  <option>Operations Supervisor</option>
                </select>

                <textarea
                  rows={5}
                  placeholder="Tell us about yourself..."
                  className="w-full bg-white px-5 py-4 rounded-xl outline-none resize-none"
                />

                <button
                  type="submit"
                  className="w-full bg-[#C7B59A] text-white py-4 rounded-xl font-semibold hover:bg-[#b59f82] transition"
                >
                  Submit Application
                </button>

              </form>

            </div>

          </div>

        </section>

      </div>
    </main>
  );
}