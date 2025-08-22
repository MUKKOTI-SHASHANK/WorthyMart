import { useState } from 'react';

const InfoTabs = ({ productInfo, refundInfo, shippingInfo }) => {
  const [activeTab, setActiveTab] = useState('product');
  
  const tabs = [
    { id: 'product', label: 'Product Info', content: productInfo },
    { id: 'refund', label: 'Return & Refund Policy', content: refundInfo },
    { id: 'shipping', label: 'Shipping Info', content: shippingInfo },
  ];
  
  return (
    <div className="border-t border-gray-200 pt-8">
      {/* Tab Navigation - Mobile: Accordion style, Desktop: Tabs */}
      <div className="md:hidden">
        {tabs.map((tab) => (
          <div key={tab.id} className="border-b border-gray-200 last:border-b-0">
            <button
              className="w-full text-left px-4 py-4 font-medium text-gray-900 hover:bg-gray-50 focus-visible:ring-2 focus-visible:ring-accent-500 focus-visible:ring-inset"
              onClick={() => setActiveTab(activeTab === tab.id ? '' : tab.id)}
              aria-expanded={activeTab === tab.id}
            >
              <div className="flex items-center justify-between">
                <span>{tab.label}</span>
                <svg
                  className={`w-5 h-5 text-gray-400 transition-transform ${
                    activeTab === tab.id ? 'rotate-180' : ''
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </button>
            {activeTab === tab.id && (
              <div className="px-4 pb-4 text-gray-600 animate-slide-down">
                {tab.content}
              </div>
            )}
          </div>
        ))}
      </div>
      
      {/* Desktop Tabs */}
      <div className="hidden md:block">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-4 px-1 font-medium text-sm transition-colors focus-visible:ring-2 focus-visible:ring-accent-500 focus-visible:ring-offset-2 rounded ${
                  activeTab === tab.id
                    ? 'text-accent-500 border-b-2 border-accent-500'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
                aria-current={activeTab === tab.id ? 'page' : undefined}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
        
        <div className="py-6">
          <div className="text-gray-600 leading-relaxed">
            {tabs.find(tab => tab.id === activeTab)?.content}
          </div>
        </div>
      </div>
    </div>
  );
};

export default InfoTabs;