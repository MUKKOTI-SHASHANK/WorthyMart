import { useState } from 'react';

const Accordion = ({ items }) => {
  const [openIndex, setOpenIndex] = useState(null);
  
  const toggleItem = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };
  
  return (
    <div className="space-y-4">
      {items.map((item, index) => (
        <div key={index} className="card border border-gray-200 animate-slide-up" style={{animationDelay: `${index * 0.1}s`}}>
          <button
            className="w-full text-left p-6 focus-visible:ring-2 focus-visible:ring-accent-500 focus-visible:ring-inset rounded-2xl hover:bg-gray-50 transition-colors duration-200"
            onClick={() => toggleItem(index)}
            aria-expanded={openIndex === index}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900">
                {item.question}
              </h3>
              <svg
                className={`w-5 h-5 text-gray-400 transition-transform flex-shrink-0 ml-4 ${
                  openIndex === index ? 'rotate-180' : ''
                }`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </button>
          
          {openIndex === index && (
            <div className="px-6 pb-6 text-gray-600 leading-relaxed animate-slide-down">
              {item.answer}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default Accordion;