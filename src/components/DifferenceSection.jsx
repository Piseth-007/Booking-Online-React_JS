import { Globe, Leaf, ShieldCheck, Headphones } from "lucide-react";

const features = [
  {
    icon: Globe,
    title: "Localized Expertise",
    description:
      "Deep-rooted insights from locals who know every hidden temple and secret sunset spot.",
  },
  {
    icon: Leaf,
    title: "Sustainable Tourism",
    description:
      "We prioritize eco-conscious stays that actively give back to the Cambodian environment and people.",
  },
  {
    icon: ShieldCheck,
    title: "Verified Luxury Stays",
    description:
      "Every property is personally inspected to meet our rigorous standards of comfort and elegance.",
  },
  {
    icon: Headphones,
    title: "24/7 Local Support",
    description:
      "Our dedicated concierge team is always available to ensure your journey remains seamless and serene.",
  },
];

const team = [
  {
    name: "Sokha Phally",
    role: "Chief Executive Officer",
    description:
      "A Phnom Penh native with 15 years in luxury tourism development across Southeast Asia.",
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1200&auto=format&fit=crop",
  },
  {
    name: "Serey Vuthy",
    role: "Director of Experience",
    description:
      "Passionate about preserving Khmer arts, Serey curates our exclusive cultural partnerships.",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1200&auto=format&fit=crop",
  },
  {
    name: "Kosal Samneang",
    role: "Chief Technology Officer",
    description:
      "Ensuring our digital platform remains as smooth and intuitive as a luxury hotel check-in.",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1200&auto=format&fit=crop",
  },
];

export default function DifferenceSection() {
  return (
    <section className="bg-[#F7F6F3]">
      {/* DIFFERENCE */}
      <div className="relative overflow-hidden py-24">
        {/* PATTERN */}
        <div className="absolute inset-0 opacity-40">
          <div className="h-full w-full bg-[radial-gradient(circle_at_center,#DDD8CF_18%,transparent_19%)] bg-size-[32px_32px]" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-12">
          {/* TOP */}
          <div className="mb-16 text-center">
            <h2 className="text-4xl font-medium tracking-tight text-[#0A2342]">
              The KhmerStay Difference
            </h2>

            <p className="mt-4 text-sm text-[#6B7280]">
              Why travelers choose us for their most precious memories in the
              Kingdom.
            </p>
          </div>

          {/* CARDS */}
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, index) => {
              const Icon = feature.icon;

              return (
                <div
                  key={index}
                  className="rounded-3xl bg-white p-8 shadow-[0_10px_30px_rgba(0,0,0,0.05)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_60px_rgba(0,0,0,0.08)]"
                >
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-full bg-[#EAB308]">
                    <Icon size={18} className="text-[#0A2342]" />
                  </div>

                  <h3 className="mb-4 text-[24px] font-medium leading-tight text-[#0A2342]">
                    {feature.title}
                  </h3>

                  <p className="leading-7 text-[#6B7280]">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* TEAM */}
      <div className="mx-auto max-w-7xl px-6 py-28 lg:px-12">
        <div className="mb-16">
          <h2 className="text-5xl font-medium tracking-tight text-[#0A2342]">
            Meet Our Visionaries
          </h2>

          <div className="mt-5 flex items-center gap-8">
            <p className="max-w-md leading-7 text-[#6B7280]">
              Combining local Cambodian wisdom with international hospitality
              standards.
            </p>

            <div className="hidden h-px flex-1 bg-[#D6D3D1] md:block" />
          </div>
        </div>

        {/* TEAM GRID */}
        <div className="grid gap-10 md:grid-cols-3">
          {team.map((member, index) => (
            <div key={index}>
              <div className="group overflow-hidden rounded-[22px]">
                <img
                  src={member.image}
                  alt={member.name}
                  className="h-105 w-full object-cover transition duration-700 group-hover:scale-105"
                />
              </div>

              <div className="mt-6">
                <h3 className="text-[28px] font-medium text-[#0A2342]">
                  {member.name}
                </h3>

                <p className="mt-2 text-sm font-medium uppercase tracking-wide text-[#C58A1B]">
                  {member.role}
                </p>

                <p className="mt-4 leading-7 text-[#6B7280]">
                  {member.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
