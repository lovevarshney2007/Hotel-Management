import { SlidersHorizontal, IndianRupee, Star } from 'lucide-react';
import { useState } from 'react';

const Filters = ({ onFilterChange, currentFilters }) => {
  const [isOpen, setIsOpen] = useState(false);
  
  const [minPrice, setMinPrice] = useState(currentFilters.min_price || '');
  const [maxPrice, setMaxPrice] = useState(currentFilters.max_price || '');
  const [minRating, setMinRating] = useState(currentFilters.min_rating || '');
  const [sortBy, setSortBy] = useState(currentFilters.order_by || '');

  const applyFilters = () => {
    const newFilters = {};
    if (minPrice) newFilters.min_price = minPrice;
    if (maxPrice) newFilters.max_price = maxPrice;
    if (minRating) newFilters.min_rating = minRating;
    if (sortBy) newFilters.order_by = sortBy;
    
    onFilterChange(newFilters);
    if (window.innerWidth < 768) {
      setIsOpen(false);
    }
  };

  const clearFilters = () => {
    setMinPrice('');
    setMaxPrice('');
    setMinRating('');
    setSortBy('');
    onFilterChange({
      min_price: null,
      max_price: null,
      min_rating: null,
      order_by: null
    });
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 h-fit">
      <div 
        className="p-5 flex justify-between items-center cursor-pointer md:cursor-auto border-b border-gray-100 dark:border-gray-700"
        onClick={() => setIsOpen(!isOpen)}
      >
        <h2 className="text-lg font-bold flex items-center gap-2 text-gray-900 dark:text-white">
          <SlidersHorizontal className="h-5 w-5 text-primary-500" />
          Filters
        </h2>
        <button className="md:hidden text-gray-500 dark:text-gray-400">
          {isOpen ? 'Hide' : 'Show'}
        </button>
      </div>

      <div className={`p-5 space-y-6 ${isOpen ? 'block' : 'hidden md:block'}`}>
        
        {/* Sort By */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Sort By</label>
          <select 
            className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-2.5 text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-500/50 appearance-none"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="">Recommended</option>
            <option value="price">Price: Low to High</option>
            <option value="-price">Price: High to Low</option>
            <option value="-rating">Highest Rated</option>
          </select>
        </div>

        {/* Price Range */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 flex items-center">
            <IndianRupee className="h-4 w-4 mr-1" /> Price Range
          </label>
          <div className="flex items-center gap-2">
            <input 
              type="number" 
              placeholder="Min" 
              className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl px-3 py-2 text-sm text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-500/50"
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
            />
            <span className="text-gray-400">-</span>
            <input 
              type="number" 
              placeholder="Max" 
              className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl px-3 py-2 text-sm text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-500/50"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
            />
          </div>
        </div>

        {/* Rating */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 flex items-center">
            <Star className="h-4 w-4 mr-1" /> Minimum Rating
          </label>
          <input 
            type="range" 
            min="0" 
            max="5" 
            step="0.5" 
            value={minRating || 0}
            onChange={(e) => setMinRating(e.target.value)}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700 accent-primary-500"
          />
          <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mt-2">
            <span>Any</span>
            <span className="font-semibold text-primary-600 dark:text-primary-400">
              {minRating ? `${minRating}+ Stars` : 'Select'}
            </span>
            <span>5 Stars</span>
          </div>
        </div>

        <div className="flex flex-col gap-2 pt-2">
          <button 
            onClick={applyFilters}
            className="w-full bg-primary-600 hover:bg-primary-700 text-white rounded-xl py-2.5 font-medium transition-colors shadow-sm"
          >
            Apply Filters
          </button>
          <button 
            onClick={clearFilters}
            className="w-full bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-200 rounded-xl py-2.5 font-medium transition-colors"
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
};

export default Filters;
