import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import HorizontalScroll from '../components/HorizontalScroll';
import productsData from '../data/products.json';

const Home = () => {
  // Get products for horizontal scroll (first 6)
  const scrollProducts = productsData.slice(0, 6);
  
  return (
    <div>
      {/* Hero Section */}
      <Hero
        title="Where Transparency Meets Opportunity"
        subtitle="Experience a marketplace defined by trust, efficiency, and growth—where sellers thrive and customers shop with confidence."
        ctaLabel="Shop All Products"
        // ctaHref="/category/all-products"
      />
      
      {/* Horizontal Infinite Scroll */}
      <HorizontalScroll 
        products={scrollProducts} 
        title="Trending Sustainable Products"
      />
      
      {/* Why Sellers Should Join WorthyMart Section */}
      <section className="py-20 bg-white animate-fade-in">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-gray-900 mb-8 animate-slide-up">
              Why Sellers Should Join <span className="text-accent-500">WorthyMart</span>
            </h2>
            <p className="text-lg text-gray-600 mb-12 animate-slide-up" style={{animationDelay: '0.1s'}}>
              At WorthyMart, we are building a trusted marketplace where sellers grow faster and customers shop with confidence. Partnering with us means:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
              {/* 1. Transparent & Seller-Friendly Policies */}
              <div className="flex items-start gap-4 animate-slide-up">
                <span className="flex-shrink-0 bg-blue-100 text-blue-600 rounded-full p-3">
                  <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2l4-4M7 20h10a2 2 0 002-2V6a2 2 0 00-2-2H7a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
                </span>
                <div>
                  <h3 className="font-semibold text-lg mb-1">Transparent & Seller-Friendly Policies</h3>
                  <ul className="list-disc ml-5 text-gray-600">
                    <li>Clear commission structure, no hidden charges.</li>
                    <li>Standardized return & refund policies → fair to both sellers and buyers.</li>
                    <li>Protection against fraudulent returns.</li>
                  </ul>
                </div>
              </div>
              {/* 2. Competitive Advantage with Best Rates */}
              <div className="flex items-start gap-4 animate-slide-up" style={{animationDelay: '0.1s'}}>
                <span className="flex-shrink-0 bg-green-100 text-green-600 rounded-full p-3">
                  <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 1.343-3 3s1.343 3 3 3s3-1.343 3-3s-1.343-3-3-3zm0 0V4m0 10v4m8-8a8 8 0 11-16 0a8 8 0 0116 0z"/></svg>
                </span>
                <div>
                  <h3 className="font-semibold text-lg mb-1">Competitive Advantage with Best Rates</h3>
                  <ul className="list-disc ml-5 text-gray-600">
                    <li>We ensure you get best-in-market pricing support.</li>
                    <li>Tools to dynamically adjust prices to stay competitive.</li>
                    <li>Higher visibility for products with best rates → more sales.</li>
                  </ul>
                </div>
              </div>
              {/* 3. Faster Payouts & Instant Refunds */}
              <div className="flex items-start gap-4 animate-slide-up" style={{animationDelay: '0.2s'}}>
                <span className="flex-shrink-0 bg-yellow-100 text-yellow-600 rounded-full p-3">
                  <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M17 9V7a5 5 0 00-10 0v2m12 4v6a2 2 0 01-2 2H7a2 2 0 01-2-2v-6m16 0H4"/></svg>
                </span>
                <div>
                  <h3 className="font-semibold text-lg mb-1">Faster Payouts & Instant Refunds</h3>
                  <ul className="list-disc ml-5 text-gray-600">
                    <li>Customers love instant refunds → drives trust & repeat purchases.</li>
                    <li>Sellers benefit from faster settlement cycles → improved cash flow.</li>
                  </ul>
                </div>
              </div>
              {/* 4. Wider Reach & Growth Opportunities */}
              <div className="flex items-start gap-4 animate-slide-up" style={{animationDelay: '0.3s'}}>
                <span className="flex-shrink-0 bg-purple-100 text-purple-600 rounded-full p-3">
                  <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 1.343-3 3s1.343 3 3 3s3-1.343 3-3s-1.343-3-3-3zm0 0V4m0 10v4m8-8a8 8 0 11-16 0a8 8 0 0116 0z"/></svg>
                </span>
                <div>
                  <h3 className="font-semibold text-lg mb-1">Wider Reach & Growth Opportunities</h3>
                  <ul className="list-disc ml-5 text-gray-600">
                    <li>Access to a large and growing customer base across India.</li>
                    <li>Marketing, promotions & campaigns run by WorthyMart to boost your sales.</li>
                    <li>Multi-category reach: electronics, home improvement, paints, construction supplies, and more.</li>
                  </ul>
                </div>
              </div>
              {/* 5. Technology & Support */}
              <div className="flex items-start gap-4 animate-slide-up" style={{animationDelay: '0.4s'}}>
                <span className="flex-shrink-0 bg-pink-100 text-pink-600 rounded-full p-3">
                  <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 17v-2a2 2 0 012-2h2a2 2 0 012 2v2m-6 4h6a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
                </span>
                <div>
                  <h3 className="font-semibold text-lg mb-1">Technology & Support</h3>
                  <ul className="list-disc ml-5 text-gray-600">
                    <li>Easy-to-use seller dashboard with real-time inventory & order tracking.</li>
                    <li>API integrations for bulk uploads and stock sync.</li>
                    <li>24x7 Seller Support & dedicated account managers for top sellers.</li>
                  </ul>
                </div>
              </div>
            </div>
            {/* Why Align With Our Policies */}
            <div className="mt-16 bg-gray-50 rounded-lg p-8 animate-slide-up" style={{animationDelay: '0.5s'}}>
              <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center justify-center gap-2">
                <svg className="w-7 h-7 text-accent-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M12 20a8 8 0 100-16 8 8 0 000 16z"/></svg>
                Why Align With Our Policies?
              </h3>
              <ul className="list-disc ml-5 text-lg text-gray-700 text-left">
                <li>Consistency in policies builds customer trust, which directly increases your sales.</li>
                <li>Standard refunds & return handling ensures hassle-free operations.</li>
                <li>Competitive pricing + instant refunds → better customer experience → repeat buyers → more revenue for sellers.</li>
              </ul>
            </div>
            {/* Summary CTA */}
            <div className="mt-12 animate-slide-up" style={{animationDelay: '0.6s'}}>
              <p className="text-xl font-semibold text-gray-800 mb-6">👉 In short, by joining <span className="text-accent-500">WorthyMart</span>, sellers get more visibility, faster payments, and happier customers — all backed by a transparent, growth-focused partnership.</p>
              <Link to="/login" className="btn-primary text-lg px-8 py-4">Join as a Seller</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;