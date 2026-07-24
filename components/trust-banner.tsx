export default function TrustBanner() {
  return (
    <section className="bg-[#1A3C6E] py-16">
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-20">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center text-white">

          <div>
            <h3 className="text-4xl font-bold">500+</h3>
            <p className="text-white/70 mt-2">Happy Clients</p>
          </div>

          <div>
            <h3 className="text-4xl font-bold">500+</h3>
            <p className="text-white/70 mt-2">Projects Completed</p>
          </div>

          <div>
            <h3 className="text-4xl font-bold">99%</h3>
            <p className="text-white/70 mt-2">Client Satisfaction</p>
          </div>

          <div>
            <h3 className="text-4xl font-bold">5+</h3>
            <p className="text-white/70 mt-2">Years Experience</p>
          </div>

        </div>
      </div>
    </section>
  );
}