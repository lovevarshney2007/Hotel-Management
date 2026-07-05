import { useState } from 'react';
import Hero from '../components/Hero';
import Filters from '../components/Filters';
import HotelList from '../components/HotelList';
import { useHotels } from '../hooks/useHotels';

const Home = () => {
  const { hotels, loading, error, params, setParams, totalCount } = useHotels({ limit: 12, skip: 0 });

  const handleSearch = (searchParams) => {
    setParams((prev) => ({
      ...prev,
      ...searchParams,
      skip: 0 // Reset pagination on new search
    }));
  };

  const handleFilterChange = (filterParams) => {
    setParams((prev) => {
      const newParams = { ...prev, ...filterParams, skip: 0 };
      // Clean up null values
      Object.keys(newParams).forEach(key => {
        if (newParams[key] === null) {
          delete newParams[key];
        }
      });
      return newParams;
    });
  };

  const handlePageChange = (direction) => {
    setParams((prev) => ({
      ...prev,
      skip: prev.skip + (direction === 'next' ? prev.limit : -prev.limit)
    }));
    // Scroll to top of results
    document.getElementById('results-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  const currentPage = Math.floor(params.skip / params.limit) + 1;
  const totalPages = Math.ceil(totalCount / params.limit);
  const hasNextPage = params.skip + params.limit < totalCount;
  const hasPrevPage = params.skip > 0;

  return (
    <div>
      <Hero onSearch={handleSearch} />
      
      <div id="results-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row gap-8">
          
          {/* Sidebar */}
          <div className="w-full md:w-64 lg:w-72 flex-shrink-0">
            <Filters onFilterChange={handleFilterChange} currentFilters={params} />
          </div>

          {/* Main Content */}
          <div className="flex-1">
            <div className="mb-6 flex justify-between items-end">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                  {params.location ? `Hotels in ${params.location}` : 'Featured Hotels'}
                </h2>
                <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
                  {loading ? 'Loading...' : `Showing ${hotels.length} of ${totalCount} results`}
                </p>
              </div>
            </div>

            <HotelList hotels={hotels} loading={loading} error={error} />
            
            {/* Pagination */}
            {!loading && hotels.length > 0 && totalPages > 1 && (
              <div className="mt-12 flex justify-center items-center gap-4 border-t border-gray-200 dark:border-gray-800 pt-8">
                <button 
                  onClick={() => handlePageChange('prev')}
                  disabled={!hasPrevPage}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    hasPrevPage 
                      ? 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-700 shadow-sm' 
                      : 'bg-gray-100 dark:bg-gray-900 text-gray-400 dark:text-gray-600 cursor-not-allowed'
                  }`}
                >
                  Previous
                </button>
                <span className="text-gray-600 dark:text-gray-400 font-medium">
                  Page {currentPage} of {totalPages || 1}
                </span>
                <button 
                  onClick={() => handlePageChange('next')}
                  disabled={!hasNextPage}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    hasNextPage 
                      ? 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-700 shadow-sm' 
                      : 'bg-gray-100 dark:bg-gray-900 text-gray-400 dark:text-gray-600 cursor-not-allowed'
                  }`}
                >
                  Next
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
