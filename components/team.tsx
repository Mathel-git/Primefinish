"use client";

export default function Team() {
  const team = [
    {
      name: "Uche Mathew",
      role: "Chief Executive Officer",
      image: "/images/team-1.jpg",
    },
    {
      name: "Adobi Thelma",
      role: "Operations Manager",
      image: "/images/team-2.jpg",
    },
    {
      name: "Declan Uche",
      role: "Cleaning Supervisor",
      image: "/images/team-3.jpg",
    },
  ];

  return (
    <section className="bg-[#F8F6F2] py-28">

      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-20">

        <div className="text-center max-w-3xl mx-auto">

          <span className="uppercase tracking-[3px] text-[#B08D57] text-sm">
            Leadership Team
          </span>

          <h2 className="mt-5 text-5xl font-bold text-[#1C1C1C]">
            Meet Our Executive Team
          </h2>

          <p className="mt-5 text-gray-600">
            Experienced professionals dedicated to maintaining
            excellence across every PrimeFinish project.
          </p>

        </div>

        <div className="grid md:grid-cols-3 gap-10 mt-16">

          {team.map((member, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl overflow-hidden shadow-lg"
            >
              <img
                src={member.image}
                alt={member.name}
                className="w-full h-[400px] object-cover"
              />

              <div className="p-8">

                <h3 className="text-2xl font-semibold text-[#1C1C1C]">
                  {member.name}
                </h3>

                <p className="mt-2 text-[#B08D57]">
                  {member.role}
                </p>

              </div>
            </div>
          ))}

        </div>

      </div>

    </section>
  );
}