import { Star, MapPin } from 'lucide-react';

const HotelCard = ({ hotel }) => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 group flex flex-col h-full border border-gray-100 dark:border-gray-700">
      <div className="relative h-60 overflow-hidden">
        <img 
          src={hotel.thumbnail} 
          alt={hotel.name} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute top-4 right-4 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm px-3 py-1 rounded-full flex items-center shadow-sm">
          <Star className="h-4 w-4 text-yellow-500 fill-yellow-500 mr-1" />
          <span className="font-bold text-sm text-gray-900 dark:text-gray-100">{hotel.rating.toFixed(1)}</span>
        </div>
      </div>
      <div className="p-5 flex-grow flex flex-col">
        <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 mb-2">
          <MapPin className="h-4 w-4 mr-1 text-primary-500" />
          {hotel.location}
        </div>
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 line-clamp-1">{hotel.name}</h3>
        <p className="text-gray-600 dark:text-gray-300 text-sm mb-4 line-clamp-3 flex-grow">
          {hotel.description}
        </p>
        <div className="pt-4 border-t border-gray-100 dark:border-gray-700 flex items-end justify-between mt-auto">
          <div>
            <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider font-semibold">Price per night</p>
            <p className="text-2xl font-bold text-primary-600 dark:text-primary-400">
              ₹{Number(hotel.price).toLocaleString('en-IN', { maximumFractionDigits: 0 })}
            </p>
          </div>
          <button className="bg-gray-900 hover:bg-gray-800 dark:bg-white dark:hover:bg-gray-100 dark:text-gray-900 text-white px-5 py-2 rounded-xl font-medium transition-colors text-sm">
            View Details
          </button>
        </div>
      </div>
    </div>
  );
};

export default HotelCard;
