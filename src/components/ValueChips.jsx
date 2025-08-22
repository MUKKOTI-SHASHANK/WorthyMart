import Icon from './Icon';

const ValueChips = () => {
  const values = [
    { label: 'Sustainable', icon: 'leaf' },
    { label: 'Zero Waste', icon: 'recycle' },
    { label: 'Vegan', icon: 'heart' },
    { label: 'Recycled', icon: 'recycle' },
    { label: 'Fair Trade', icon: 'shield' },
  ];
  
  return (
    <div className="flex flex-wrap gap-3 justify-center">
      {values.map((value, index) => (
        <div
          key={value.label}
          className="flex items-center space-x-2 px-4 py-2 bg-white rounded-full border border-gray-200 text-sm font-medium text-gray-700 hover:border-accent-200 hover:bg-accent-50 hover:scale-105 transition-all duration-200 animate-slide-up"
          style={{animationDelay: `${index * 0.1}s`}}
        >
          <Icon name={value.icon} className="w-4 h-4 text-accent-500" />
          <span>{value.label}</span>
        </div>
      ))}
    </div>
  );
};

export default ValueChips;