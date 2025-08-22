import { Link } from 'react-router-dom';

const PromoBanner = ({ title, image, ctaText, ctaHref, className = '' }) => {
  return (
    <section className={`py-16 ${className}`}>
      <div className="container mx-auto px-4">
        <div className="card overflow-hidden">
          <div className="flex flex-col lg:flex-row items-center">
            <div className="lg:w-1/2 p-8 lg:p-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
                {title}
              </h2>
              <Link to={ctaHref} className="btn-primary">
                {ctaText}
              </Link>
            </div>
            <div className="lg:w-1/2">
              <img
                src={image}
                alt={title}
                className="w-full h-64 lg:h-80 object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PromoBanner;