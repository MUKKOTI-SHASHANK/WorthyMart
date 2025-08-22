import { useState } from 'react';

const NewsletterSignup = () => {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  
  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setIsSubmitted(true);
      setEmail('');
      setTimeout(() => setIsSubmitted(false), 3000);
    }
  };
  
  return (
    <div>
      <h3 className="font-bold text-lg text-gray-900 mb-2">Stay in the Loop</h3>
      <p className="text-gray-600 text-sm mb-6">
        Get updates on new products, sustainability tips, and exclusive offers.
      </p>
      
      {isSubmitted ? (
        <div className="bg-accent-50 border border-accent-200 rounded-xl p-4 text-accent-700 animate-fade-in">
          Thank you for subscribing! We'll be in touch soon.
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md">
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="input flex-1"
            required
            aria-label="Email address"
          />
          <button type="submit" className="btn-primary whitespace-nowrap">
            Subscribe
          </button>
        </form>
      )}
    </div>
  );
};

export default NewsletterSignup;