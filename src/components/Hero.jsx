import {
  MapPin,
  CalendarDays,
  Users,
  Search,
  Sun,
  Sparkles,
} from "lucide-react";
const Hero = () => {
  return (
    <section className="relative min-h-screen overflow-hidden pt-32">
      <div
        className="absolute inset-0 bg-cover bg-center scale-110"
        style={{
          backgroundImage:
            "url('https://d37rmf1ynyg9aw.cloudfront.net/fit-in/1280x1280/data/v4/destinations/160af03f-fd62-4c45-a33f-d7b2167a0c01/resources/5138.jpg')",
        }}
      ></div>

      <div className="absolute inset-0 bg-linear-to-b from-black/70 via-black/35 to-white"></div>

      {/* Main Container */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-10 pt-36 pb-24">
        {/* Hero Content */}
        <div className="flex flex-col items-center text-center text-white">
          {/* Heading */}
          <h1 className="max-w-5xl text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
            Discover Your Sanctuary in the Kingdom
          </h1>

          {/* Subtitle */}
          <p className="mt-5 max-w-3xl text-base md:text-lg text-gray-200 leading-8">
            Curated luxury stays and authentic Khmer experiences designed for
            the modern explorer.
          </p>

          {/* Search Box */}
          <div className="w-full max-w-5xl mt-12 bg-white/10 backdrop-blur-md border border-white/20 rounded-[30px] p-4 lg:p-5 shadow-2xl">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Destination */}
              <div className="bg-white/10 rounded-2xl px-5 py-4 text-left">
                <p className="text-xs uppercase tracking-wide text-gray-300 mb-2">
                  Destination
                </p>

                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-gray-200" />

                  <input
                    type="text"
                    placeholder="Where to?"
                    className="bg-transparent outline-none text-white placeholder:text-gray-300 w-full"
                  />
                </div>
              </div>

              {/* Dates */}
              <div className="bg-white/10 rounded-2xl px-5 py-4 text-left">
                <p className="text-xs uppercase tracking-wide text-gray-300 mb-2">
                  Dates
                </p>

                <div className="flex items-center gap-3">
                  <CalendarDays className="w-5 h-5 text-gray-200" />

                  <input
                    type="text"
                    placeholder="Check-in – Out"
                    className="bg-transparent outline-none text-white placeholder:text-gray-300 w-full"
                  />
                </div>
              </div>

              {/* Guests */}
              <div className="bg-white/10 rounded-2xl px-5 py-4 text-left">
                <p className="text-xs uppercase tracking-wide text-gray-300 mb-2">
                  Guests
                </p>

                <div className="flex items-center gap-3">
                  <Users className="w-5 h-5 text-gray-200" />

                  <input
                    type="text"
                    placeholder="2 Adults"
                    className="bg-transparent outline-none text-white placeholder:text-gray-300 w-full"
                  />
                </div>
              </div>

              {/* Button */}
              <button className="bg-[#B8860B] hover:bg-[#D4A017] transition-all duration-300 rounded-2xl font-semibold flex items-center justify-center gap-2 text-white py-4 shadow-lg">
                <Search className="w-5 h-5" />
                Explore
              </button>
            </div>
          </div>
        </div>

        {/* Weather Card */}
        <div className="hidden lg:flex justify-end mt-15">
          <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl px-5 py-4 flex items-center gap-4 text-white">
            <div>
              <p className="text-sm text-gray-200">Siem Reap</p>

              <h3 className="text-3xl font-bold">28°C</h3>

              <p className="text-sm text-gray-300">Sunny & Clear</p>
            </div>

            <Sun className="w-10 h-10 text-yellow-300" />
          </div>
        </div>
      </div>

      {/* Bottom Offer Banner */}
      <div className="absolute bottom-0 left-0 w-full  bg-[#3D3425]/95 backdrop-blur-md border-t border-[#5A4B35]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Left */}
          <div className="flex items-center gap-4 text-white">
            <Sparkles className="text-[#E0B84C] w-5 h-5" />

            <div>
              <h4 className="text-sm font-semibold uppercase tracking-wide text-[#E0B84C]">
                Special Khmer New Year Offer
              </h4>

              <p className="text-sm text-gray-300">
                Enjoy up to 35% off on stays during the Water Festival. Limited
                availability.
              </p>
            </div>
          </div>

          {/* Button */}
          <button className="bg-[#F4D58D] hover:bg-[#EAC46A] transition-all duration-300 text-[#3D3425] px-6 py-2 rounded-full font-semibold shadow-md">
            Claim Offer
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
