const QuantityInput = ({ quantity, onChange, min = 1, max = 99, className = '' }) => {
  const handleIncrement = () => {
    if (quantity < max) {
      onChange(quantity + 1);
    }
  };
  
  const handleDecrement = () => {
    if (quantity > min) {
      onChange(quantity - 1);
    }
  };
  
  const handleChange = (e) => {
    const value = parseInt(e.target.value) || min;
    const clampedValue = Math.max(min, Math.min(max, value));
    onChange(clampedValue);
  };
  
  return (
    <div className={`flex items-center border border-gray-200 rounded-lg overflow-hidden hover:border-accent-300 transition-colors duration-200 ${className}`}>
      <button
        type="button"
        onClick={handleDecrement}
        disabled={quantity <= min}
        className="px-3 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-50 hover:scale-110 disabled:opacity-50 disabled:cursor-not-allowed focus-visible:ring-2 focus-visible:ring-accent-500 focus-visible:ring-offset-2 transition-all duration-200"
        aria-label="Decrease quantity"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
        </svg>
      </button>
      
      <input
        type="number"
        value={quantity}
        onChange={handleChange}
        min={min}
        max={max}
        className="w-16 px-3 py-2 text-center border-0 focus:ring-0 focus:outline-none"
        aria-label="Quantity"
      />
      
      <button
        type="button"
        onClick={handleIncrement}
        disabled={quantity >= max}
        className="px-3 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-50 hover:scale-110 disabled:opacity-50 disabled:cursor-not-allowed focus-visible:ring-2 focus-visible:ring-accent-500 focus-visible:ring-offset-2 transition-all duration-200"
        aria-label="Increase quantity"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
        </svg>
      </button>
    </div>
  );
};

export default QuantityInput;