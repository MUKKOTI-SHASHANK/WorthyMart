import { useState } from 'react';
import useFilterStore from '../store/filters';

const FiltersPanel = ({ isMobile = false, onClose = null }) => {
  const { priceRange, sizes, setPriceRange, toggleSize, reset } = useFilterStore();
  const [localPriceRange, setLocalPriceRange] = useState(priceRange);
  
  const availableSizes = ['Small', 'Medium', 'Large'];
  
  const handlePriceChange = (index, value) => {
    const newRange = [...localPriceRange];
    newRange[index] = parseInt(value) || 0;
    setLocalPriceRange(newRange);
    setPriceRange(newRange);
  };
  
  const handleReset = () => {
    reset();
    setLocalPriceRange([0, 100]);
  };
  
  const content = (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-gray-900">Filters</h3>
        <button
          onClick={handleReset}
          className="text-sm text-accent-500 hover:text-accent-600 focus-visible:ring-2 focus-visible:ring-accent-500 rounded px-2 py-1"
        >
          Reset All
        </button>
      </div>
      
      {/* Price Range */}
      <div>
        <h4 className="font-medium text-gray-900 mb-4">Price Range</h4>
        <div className="space-y-4">
          <div className="flex items-center space-x-4">
            <div>
              <label htmlFor="min-price" className="sr-only">Minimum price</label>
              <input
                id="min-price"
                type="number"
                placeholder="Min"
                value={localPriceRange[0]}
                onChange={(e) => handlePriceChange(0, e.target.value)}
                className="w-20 px-3 py-2 border border-gray-200 rounded-lg focus:border-accent-500 focus:ring-2 focus:ring-accent-500/20 text-sm"
                min="0"
                max="100"
              />
            </div>
            <span className="text-gray-500">—</span>
            <div>
              <label htmlFor="max-price" className="sr-only">Maximum price</label>
              <input
                id="max-price"
                type="number"
                placeholder="Max"
                value={localPriceRange[1]}
                onChange={(e) => handlePriceChange(1, e.target.value)}
                className="w-20 px-3 py-2 border border-gray-200 rounded-lg focus:border-accent-500 focus:ring-2 focus:ring-accent-500/20 text-sm"
                min="0"
                max="100"
              />
            </div>
          </div>
          
          {/* Visual Range Slider */}
          <div className="relative">
            <div className="h-2 bg-gray-200 rounded-full">
              <div
                className="h-full bg-accent-500 rounded-full"
                style={{
                  marginLeft: `${localPriceRange[0]}%`,
                  width: `${localPriceRange[1] - localPriceRange[0]}%`,
                }}
              />
            </div>
          </div>
        </div>
      </div>
      
      {/* Size Filter */}
      <div>
        <h4 className="font-medium text-gray-900 mb-4">Size</h4>
        <div className="space-y-3">
          {availableSizes.map((size) => (
            <label key={size} className="flex items-center cursor-pointer group">
              <input
                type="checkbox"
                checked={sizes.includes(size)}
                onChange={() => toggleSize(size)}
                className="w-4 h-4 text-accent-500 border-gray-300 rounded focus:ring-accent-500 focus:ring-2"
              />
              <span className="ml-3 text-sm text-gray-700 group-hover:text-gray-900">
                {size}
              </span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
  
  if (isMobile) {
    return (
      <div className="fixed inset-0 z-50 flex">
        {/* Backdrop */}
        <div
          className="fixed inset-0 bg-black bg-opacity-50"
          onClick={onClose}
        />
        
        {/* Panel */}
        <div className="relative bg-white w-full max-w-sm p-6 overflow-y-auto">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900">Filters</h2>
            <button
              onClick={onClose}
              className="p-2 -mr-2 text-gray-400 hover:text-gray-600 focus-visible:ring-2 focus-visible:ring-accent-500 rounded"
              aria-label="Close filters"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          {content}
        </div>
      </div>
    );
  }
  
  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-6 sticky top-28">
      {content}
    </div>
  );
};

export default FiltersPanel;