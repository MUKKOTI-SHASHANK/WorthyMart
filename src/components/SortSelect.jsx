import useFilterStore from '../store/filters';

const SortSelect = ({ className = '' }) => {
  const { sortKey, setSortKey } = useFilterStore();
  
  const sortOptions = [
    { value: 'featured', label: 'Featured' },
    { value: 'price-asc', label: 'Price: Low to High' },
    { value: 'price-desc', label: 'Price: High to Low' },
    { value: 'newest', label: 'Newest' },
  ];
  
  return (
    <div className={`flex items-center space-x-2 ${className}`}>
      <label htmlFor="sort-select" className="text-sm font-medium text-gray-700 whitespace-nowrap">
        Sort by:
      </label>
      <select
        id="sort-select"
        value={sortKey}
        onChange={(e) => setSortKey(e.target.value)}
        className="border border-gray-200 rounded-lg px-3 py-2 focus:border-accent-500 focus:ring-2 focus:ring-accent-500/20 text-sm bg-white"
      >
        {sortOptions.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default SortSelect;