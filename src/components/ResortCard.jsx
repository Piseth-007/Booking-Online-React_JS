import { Star } from "lucide-react";

const ResortCard = ({ resort }) => {
  return (
    <div className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition duration-500 group">
      <div className="relative overflow-hidden">
        <img
          src={resort.image}
          alt={resort.title}
          className="w-full h-70 object-cover group-hover:scale-110 transition duration-700"
        />

        <span className="absolute top-4 right-4 bg-[#E8C56B] text-black text-xs font-semibold px-3 py-1 rounded-full shadow">
          {resort.price}
        </span>
      </div>

      <div className="p-6">
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-xl font-bold text-[#0B1C48]">{resort.title}</h3>

          <div className="flex items-center gap-1 text-sm font-medium text-[#B8860B]">
            <Star className="w-4 h-4 fill-[#B8860B]" />
            {resort.rating}
          </div>
        </div>

        <p className="mt-4 text-gray-500 leading-7 text-sm">
          {resort.description}
        </p>

        <div className="flex flex-wrap gap-2 mt-5">
          {resort.tags.map((tag, index) => (
            <span
              key={index}
              className="bg-[#F3F3F3] text-gray-600 text-xs px-3 py-2 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ResortCard;
