import { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import Breadcrumbs from '../components/Breadcrumbs';
import PDPGallery from '../components/PDPGallery';
import QuantityInput from '../components/QuantityInput';
import InfoTabs from '../components/InfoTabs';
import ProductGrid from '../components/ProductGrid';
import productsData from '../data/products.json';
import useCartStore from '../store/cart';
import { formatCurrency } from '../utils/currency';
import { getRelatedProducts } from '../utils/productUtils';

const Product = () => {
  const { slug } = useParams();
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState('');
  const [isAdded, setIsAdded] = useState(false);
  const addItem = useCartStore((state) => state.addItem);
  
  // Find product
  const product = useMemo(() => {
    return productsData.find(p => p.slug === slug);
  }, [slug]);
  
  // Get related products
  const relatedProducts = useMemo(() => {
    if (!product) return [];
    return getRelatedProducts(productsData, product);
  }, [product]);
  
  if (!product) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Product Not Found</h1>
        <p className="text-gray-600 mb-8">The product you're looking for doesn't exist.</p>
        {/* <Link to="/category/all-products" className="btn-primary"> */}
          {/* Browse All Products */}
        {/* </Link> */}
      </div>
    );
  }
  
  const onSale = product.salePrice && product.salePrice < product.price;
  const displayPrice = product.salePrice || product.price;
  
  // Set default size if available and none selected
  if (product.sizes && product.sizes.length > 0 && !selectedSize) {
    setSelectedSize(product.sizes[0]);
  }
  
  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { 
      label: product.categories[0].charAt(0).toUpperCase() + product.categories[0].slice(1), 
      href: `/category/${product.categories[0]}` 
    },
    { label: product.title },
  ];
  
  const handleAddToCart = () => {
    const sizeToAdd = product.sizes && product.sizes.length > 0 ? selectedSize : null;
    addItem(product, quantity, sizeToAdd);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };
  
  const handleBuyNow = () => {
    handleAddToCart();
    // In a real app, this would redirect to checkout
    window.location.href = '/cart';
  };
  
  return (
    <div className="container mx-auto px-4 py-8">
      <Breadcrumbs items={breadcrumbs} />
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
        {/* Gallery */}
        <div>
          <PDPGallery images={product.images} alt={product.title} />
        </div>
        
        {/* Product Info */}
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{product.title}</h1>
            {product.sku && (
              <p className="text-sm text-gray-500">SKU: {product.sku}</p>
            )}
          </div>
          
          {/* Price */}
          <div className="flex items-center space-x-4">
            <span className="text-2xl font-bold text-gray-900">
              {formatCurrency(displayPrice)}
            </span>
            {onSale && (
              <span className="text-lg text-gray-500 line-through">
                {formatCurrency(product.price)}
              </span>
            )}
          </div>
          
          {/* Badges */}
          {product.badges && product.badges.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {product.badges.map((badge) => (
                <span
                  key={badge}
                  className={`badge ${
                    badge === 'Sale'
                      ? 'badge-sale'
                      : badge === 'Best Seller'
                      ? 'badge-primary'
                      : 'badge-secondary'
                  }`}
                >
                  {badge}
                </span>
              ))}
            </div>
          )}
          
          {/* Description */}
          <p className="text-gray-600 leading-relaxed">{product.description}</p>
          
          {/* Size Selection */}
          {product.sizes && product.sizes.length > 0 && (
            <div>
              <h3 className="font-medium text-gray-900 mb-3">Size</h3>
              <div className="flex flex-wrap gap-3">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-4 py-2 border rounded-lg font-medium transition-colors focus-visible:ring-2 focus-visible:ring-accent-500 focus-visible:ring-offset-2 ${
                      selectedSize === size
                        ? 'border-accent-500 bg-accent-50 text-accent-700'
                        : 'border-gray-200 text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}
          
          {/* Quantity */}
          <div>
            <h3 className="font-medium text-gray-900 mb-3">Quantity</h3>
            <QuantityInput
              quantity={quantity}
              onChange={setQuantity}
              className="w-32"
            />
          </div>
          
          {/* Add to Cart */}
          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={handleAddToCart}
              className={`btn-primary flex-1 transition-colors ${
                isAdded ? 'bg-green-500 hover:bg-green-600' : ''
              }`}
            >
              {isAdded ? (
                <span className="flex items-center justify-center">
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Added to Cart!
                </span>
              ) : (
                'Add to Cart'
              )}
            </button>
            <button
              onClick={handleBuyNow}
              className="btn-secondary flex-1"
            >
              Buy Now
            </button>
          </div>
          
          {/* Info Tabs */}
          <InfoTabs
            productInfo={product.info.productInfo}
            refundInfo={product.info.refund}
            shippingInfo={product.info.shipping}
          />
        </div>
      </div>
      
      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-8">You Might Also Like</h2>
          <ProductGrid products={relatedProducts} />
        </section>
      )}
    </div>
  );
};

export default Product;