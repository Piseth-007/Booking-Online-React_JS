
const DestinationCard = ({ destination }) => {
  return (
    <div
      className={`
        relative overflow-hidden rounded-3xl group cursor-pointer
        ${destination.large ? "md:row-span-2" : ""}
        ${destination.wide ? "md:col-span-2" : ""}
      `}
    >
      {/* Image */}
      <img
        src={destination.image}
        alt={destination.title}
        className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent"></div>

      {/* Content */}
      <div className="absolute bottom-0 left-0 p-6 text-white">
        {/* Tag */}
        {destination.tag && (
          <span className="bg-[#D4A017] text-black text-xs px-3 py-1 rounded-full font-semibold">
            {destination.tag}
          </span>
        )}

        {/* Title */}
        <h3 className="text-2xl font-bold mt-3">{destination.title}</h3>

        {/* Description */}
        <p className="text-sm text-gray-200 mt-2 max-w-sm">
          {destination.description}
        </p>

        {/* Properties */}
        {destination.properties && (
          <button className="mt-4 bg-white/20 backdrop-blur-md px-4 py-2 rounded-full text-sm hover:bg-white hover:text-black transition">
            {destination.properties}
          </button>
        )}
      </div>
    </div>
  );
};

export default DestinationCard;
