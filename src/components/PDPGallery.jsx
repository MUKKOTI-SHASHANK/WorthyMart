import { useState } from 'react';

const PDPGallery = ({ images, alt }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  
  if (!images || images.length === 0) {
    return (
      <div className="aspect-square bg-gray-100 rounded-2xl flex items-center justify-center">
        <span className="text-gray-400">No image available</span>
      </div>
    );
  }
  
  return (
    <div className="space-y-4">
      {/* Main Image */}
      <div className="aspect-square overflow-hidden rounded-2xl bg-gray-100 animate-scale-in">
        <img
          src={images[activeIndex]}
          alt={alt}
          className="w-full h-full object-cover transition-all duration-300"
        />
      </div>
      
      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="flex space-x-3 overflow-x-auto pb-2 animate-slide-up">
          {images.map((image, index) => (
            <button
              key={index}
              onClick={() => setActiveIndex(index)}
              className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all duration-200 hover:scale-105 focus-visible:ring-2 focus-visible:ring-accent-500 focus-visible:ring-offset-2 ${
                index === activeIndex
                  ? 'border-accent-500'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
              aria-label={`View image ${index + 1}`}
            >
              <img
                src={image}
                alt={`${alt} - Image ${index + 1}`}
                className="w-full h-full object-cover transition-transform duration-200 hover:scale-110"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default PDPGallery;