import { Plane, Hotel, UtensilsCrossed, Waves, ArrowRight } from "lucide-react";

const features = [
  {
    id: 1,
    title: "Quick Escapes",
    description: "Weekend-ready stays only a few hours away from the city.",
    icon: <Plane className="w-6 h-6" />,
  },

  {
    id: 2,
    title: "Luxury Villas",
    description: "Private pools, jungle retreats, and beachfront serenity.",
    icon: <Hotel className="w-6 h-6" />,
  },

  {
    id: 3,
    title: "Fine Dining",
    description: "Curated Khmer and international culinary experiences.",
    icon: <UtensilsCrossed className="w-6 h-6" />,
  },

  {
    id: 4,
    title: "Island Adventures",
    description: "Snorkeling, kayaking, and hidden tropical beaches.",
    icon: <Waves className="w-6 h-6" />,
  },
];

const PerfectWeekendSection = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          {/* Left Image */}
          <div className="relative">
            <div className="overflow-hidden rounded-[35px]">
              <img
                src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=2070&auto=format&fit=crop"
                alt="Perfect Weekend"
                className="w-full h-162.5 object-cover hover:scale-105 transition duration-700"
              />
            </div>

            {/* Floating Card */}
            <div className="absolute bottom-6 left-6 bg-white/90 backdrop-blur-md rounded-2xl p-5 shadow-xl max-w-xs">
              <p className="text-sm text-gray-500">Recommended Escape</p>

              <h3 className="text-xl font-bold text-[#0B1C48] mt-1">
                Koh Rong Island
              </h3>

              <p className="text-sm text-gray-500 mt-2 leading-6">
                Crystal-clear waters and luxury beachfront villas await your
                next escape.
              </p>
            </div>
          </div>

          {/* Right Content */}
          <div>
            <span className="bg-[#F3E6B3] text-[#8A6A00] text-sm font-semibold px-4 py-2 rounded-full">
              Weekend Collection
            </span>

            <h2 className="mt-6 text-4xl md:text-5xl font-bold text-[#0B1C48] leading-tight">
              Craft Your Perfect Weekend Escape
            </h2>

            <p className="mt-6 text-gray-500 leading-8 text-lg">
              Discover handpicked experiences designed for luxury, relaxation,
              and unforgettable memories across Cambodia.
            </p>

            {/* Feature Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-10">
              {features.map((feature) => (
                <div
                  key={feature.id}
                  className="bg-[#F8F8F8] rounded-3xl p-6 hover:shadow-xl transition duration-500"
                >
                  <div className="w-12 h-12 rounded-2xl bg-[#0B1C48] text-white flex items-center justify-center">
                    {feature.icon}
                  </div>

                  <h3 className="mt-5 text-lg font-bold text-[#0B1C48]">
                    {feature.title}
                  </h3>

                  <p className="mt-3 text-sm text-gray-500 leading-6">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Button */}
            <button className="mt-10 bg-[#0B1C48] hover:bg-[#132B63] transition text-white px-7 py-4 rounded-full font-semibold flex items-center gap-3 shadow-lg">
              Explore Experiences
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PerfectWeekendSection;
