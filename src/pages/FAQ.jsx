import Accordion from '../components/Accordion';

const FAQ = () => {
  const faqItems = [
    {
      question: 'What are your shipping times?',
      answer: 'We typically ship orders within 1-2 business days. Domestic orders arrive within 2-5 business days, while international orders take 7-14 business days. You\'ll receive a tracking number as soon as your order ships so you can follow its progress.'
    },
    {
      question: 'What is your return policy?',
      answer: 'We offer a 30-day return policy for unused items in their original packaging with receipt. Items must be returned in sellable condition. We\'ll provide a prepaid return label for domestic returns. Once we receive your return, refunds are processed within 5-7 business days.'
    },
    {
      question: 'Are all your products vegan?',
      answer: 'Yes! All Re.vert products are 100% vegan and cruelty-free. We never use animal-derived ingredients or test on animals. Many of our products are also certified by recognized vegan organizations. Look for the "Vegan" badge on product pages.'
    },
    {
      question: 'How do you package your products?',
      answer: 'We\'re committed to plastic-free, sustainable packaging. Orders are shipped in recycled cardboard boxes with biodegradable packing materials. Individual products are wrapped in compostable materials or recyclable paper. Our goal is zero waste packaging.'
    },
    {
      question: 'How should I care for my products?',
      answer: 'Care instructions vary by product, but most of our items are designed for easy maintenance. You\'ll find detailed care instructions on each product page under "Product Info." Generally, natural materials like bamboo should be air-dried and occasionally oiled to maintain their condition.'
    },
    {
      question: 'Do you charge duties and taxes for international orders?',
      answer: 'For international orders, the recipient is responsible for any local duties, taxes, or customs fees that may apply. These charges are determined by your local customs authority and are not included in our shipping costs. We recommend checking with your local customs office for estimated charges.'
    }
  ];
  
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Frequently Asked Questions
          </h1>
          <p className="text-xl text-gray-600">
            Got questions? We've got answers. If you don't see what you're looking for, 
            feel free to reach out to our customer service team.
          </p>
        </div>
        
        {/* FAQ Accordion */}
        <Accordion items={faqItems} />
        
        {/* Contact Section */}
        <div className="mt-16 text-center">
          <div className="bg-gray-50 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Still have questions?
            </h2>
            <p className="text-gray-600 mb-6">
              Our customer service team is here to help Monday through Friday, 9 AM to 6 PM EST.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="mailto:hello@revert.store"
                className="btn-primary"
              >
                Email Us
              </a>
              <a
                href="tel:+1-555-0123"
                className="btn-secondary"
              >
                Call Us
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQ;