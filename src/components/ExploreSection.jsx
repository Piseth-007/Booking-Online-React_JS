import DestinationCard from "../components/DestinationCard";
import destinations from "../data/destinations";
const ExploreSection = () => {
  return (
    <section className="py-24 bg-[#F8F8F8]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Section Header */}
        <div className="mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-[#0B1C48]">
            Explore the Kingdom
          </h2>

          <p className="mt-3 text-gray-500 max-w-2xl">
            From ancient temples to pristine islands, discover Cambodia's hidden
            gems.
          </p>
        </div>

        {/* Destination Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[320px]">
          {destinations.map((destination) => (
            <DestinationCard key={destination.id} destination={destination} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExploreSection;
