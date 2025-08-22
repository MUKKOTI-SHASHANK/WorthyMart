import { Link } from 'react-router-dom';
import { formatCurrency } from '../utils/currency';

const ProductCard = ({ product }) => {
  const onSale = product.salePrice && product.salePrice < product.price;
  const displayPrice = product.salePrice || product.price;
  
  return (
    <div className="group animate-slide-up">
      {/* <Link to={`/product/${product.slug}`} className="block"> */}
        <div className="card overflow-hidden">
          <div className="aspect-square relative overflow-hidden">
            <img
              src={product.images[0]}
              alt={product.title}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
            {/* Badges */}
            {product.badges && product.badges.length > 0 && (
              <div className="absolute top-3 left-3 flex flex-col gap-2 animate-slide-down">
                {product.badges.map((badge) => (
                  <span
                    key={badge}
                    className={`text-xs px-2 py-1 rounded-full font-medium transition-all duration-200 hover:scale-110 ${
                      badge === 'Sale'
                        ? 'bg-red-100 text-red-700'
                        : badge === 'Best Seller'
                        ? 'bg-accent-100 text-accent-700'
                        : 'bg-gray-100 text-gray-700'
                    }`}
                  >
                    {badge}
                  </span>
                ))}
              </div>
            )}
          </div>
          
          <div className="p-4">
            <h3 className="font-semibold text-gray-900 mb-2 group-hover:text-accent-500 transition-colors">
              {product.title}
            </h3>
            
            <div className="flex items-center justify-between">
              {/* <div className="flex items-center space-x-2">
                <span className="text-lg font-bold text-gray-900">
                  {formatCurrency(displayPrice)}
                </span>
                {onSale && (
                  <span className="text-sm text-gray-500 line-through">
                    {formatCurrency(product.price)}
                  </span>
                )}
              </div> */}
            </div>
          </div>
        </div>
      {/* </Link> */}
    </div>
  );
};

export default ProductCard;