import resorts from "../data/resorts";
import ResortCard from "./ResortCard";
import { ChevronLeft, ChevronRight } from "lucide-react";
const ResortSection = () => {
  return (
    <section className="py-24 bg-[#F4F4F4]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-[#0B1C48]">
              Luxury Resorts
            </h2>

            <p className="mt-3 text-gray-500 max-w-2xl">
              Unmatched comfort in the heart of serenity.
            </p>
          </div>

  
          <div className="flex items-center gap-3">
            <button className="w-11 h-11 rounded-full border border-gray-300 flex items-center justify-center hover:bg-[#0B1C48] hover:text-white transition">
              <ChevronLeft className="w-5 h-5" />
            </button>

            <button className="w-11 h-11 rounded-full border border-gray-300 flex items-center justify-center hover:bg-[#0B1C48] hover:text-white transition">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="flex gap-6 overflow-x-auto scrollbar-hide pb-4">
          {resorts.map((resort) => (
            <div
              key={resort.id}
              className="min-w-[320px] md:min-w-95 shrink-0"
            >
              <ResortCard resort={resort} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ResortSection;
