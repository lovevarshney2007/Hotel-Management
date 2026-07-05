import { Search, MapPin } from 'lucide-react';
import { useState } from 'react';

const Hero = ({ onSearch }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [location, setLocation] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    onSearch({ search: searchTerm, location });
  };

  return (
    <div className="relative overflow-hidden bg-primary-900 dark:bg-black text-white">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80" 
          alt="Luxury Hotel" 
          className="w-full h-full object-cover opacity-50 dark:opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary-900/90 to-transparent dark:from-black/90"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
        <div className="max-w-2xl animate-slide-up">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4">
            Find Your Perfect <span className="text-primary-400">Getaway</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-xl">
            Discover luxury hotels and premium accommodations tailored to your unparalleled comfort and style.
          </p>

          <form onSubmit={handleSearch} className="glass p-2 rounded-full flex flex-col md:flex-row gap-2 max-w-3xl">
            <div className="flex-1 flex items-center bg-white dark:bg-gray-800 rounded-full md:rounded-l-full px-4 py-2 border-r border-gray-200 dark:border-gray-700">
              <Search className="h-5 w-5 text-gray-400 mr-2" />
              <input 
                type="text" 
                placeholder="Hotel name or keyword" 
                className="w-full bg-transparent border-none focus:outline-none text-gray-900 dark:text-white placeholder-gray-500"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="flex-1 flex items-center bg-white dark:bg-gray-800 rounded-full md:rounded-r-none px-4 py-2">
              <MapPin className="h-5 w-5 text-gray-400 mr-2" />
              <input 
                type="text" 
                placeholder="Where are you going?" 
                className="w-full bg-transparent border-none focus:outline-none text-gray-900 dark:text-white placeholder-gray-500"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              />
            </div>
            <button 
              type="submit"
              className="bg-primary-600 hover:bg-primary-700 text-white rounded-full px-8 py-3 md:py-2 font-semibold transition-colors shadow-lg hover:shadow-xl"
            >
              Search
            </button>
          </form>
          
          <div className="mt-8 flex flex-wrap gap-2 text-sm text-gray-300">
            <span className="opacity-70">Popular:</span>
            {['Mumbai', 'Delhi', 'Bengaluru', 'Goa', 'Jaipur'].map(city => (
              <button 
                key={city}
                type="button"
                onClick={() => { setLocation(city); onSearch({ location: city }); }}
                className="hover:text-white hover:underline transition-all"
              >
                {city}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
