import { Link } from 'react-router-dom';
import useCartStore from '../store/cart';
import QuantityInput from '../components/QuantityInput';
import { formatCurrency } from '../utils/currency';

const Cart = () => {
  const { items, updateQty, removeItem, subtotal, clear } = useCartStore();
  
  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-md mx-auto text-center">
          <div className="mb-8">
            <svg className="w-24 h-24 mx-auto text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M17 13v6a2 2 0 01-2 2H9a2 2 0 01-2-2v-6" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Your cart is empty</h1>
          <p className="text-gray-600 mb-8">
            Looks like you haven't added any items to your cart yet. 
            Start shopping to fill it up!
          </p>
          {/* <Link to="/category/all-products" className="btn-primary">
            Start Shopping
          </Link> */}
        </div>
      </div>
    );
  }
  
  const shippingCost = subtotal >= 35 ? 0 : 5.99;
  const total = subtotal + shippingCost;
  
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Shopping Cart</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2">
          <div className="space-y-6">
            {items.map((item) => (
              <div key={item.id} className="card p-6">
                <div className="flex items-start space-x-4">
                  {/* Product Image */}
                  <div className="flex-shrink-0">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-20 h-20 object-cover rounded-lg"
                    />
                  </div>
                  
                  {/* Product Details */}
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-gray-900 mb-1">
                      {item.title}
                    </h3>
                    
                    {item.selectedSize && (
                      <p className="text-sm text-gray-600 mb-2">
                        Size: {item.selectedSize}
                      </p>
                    )}
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center space-x-2">
                          <span className="font-semibold text-gray-900">
                            {formatCurrency(item.salePrice || item.price)}
                          </span>
                          {item.salePrice && (
                            <span className="text-sm text-gray-500 line-through">
                              {formatCurrency(item.price)}
                            </span>
                          )}
                        </div>
                        
                        <span className="text-gray-400">×</span>
                        
                        <QuantityInput
                          quantity={item.qty}
                          onChange={(qty) => updateQty(item.id, qty)}
                          className="w-28"
                        />
                      </div>
                      
                      <div className="text-right">
                        <div className="font-semibold text-gray-900">
                          {formatCurrency((item.salePrice || item.price) * item.qty)}
                        </div>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="text-sm text-red-600 hover:text-red-700 focus-visible:ring-2 focus-visible:ring-red-500 rounded px-1 py-1 mt-1"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          {/* Clear Cart */}
          <div className="mt-6 text-center">
            <button
              onClick={clear}
              className="text-sm text-gray-600 hover:text-gray-900 focus-visible:ring-2 focus-visible:ring-gray-500 rounded px-2 py-1"
            >
              Clear Cart
            </button>
          </div>
        </div>
        
        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="card p-6 sticky top-28">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Order Summary</h2>
            
            <div className="space-y-4 border-t border-gray-200 pt-4">
              <div className="flex justify-between">
                <span className="text-gray-600">Subtotal</span>
                <span className="font-medium text-gray-900">
                  {formatCurrency(subtotal)}
                </span>
              </div>
              
              <div className="flex justify-between">
                <span className="text-gray-600">Shipping</span>
                <span className="font-medium text-gray-900">
                  {shippingCost === 0 ? 'Free' : formatCurrency(shippingCost)}
                </span>
              </div>
              
              {subtotal < 35 && (
                <p className="text-sm text-gray-600">
                  Add {formatCurrency(35 - subtotal)} more for free shipping!
                </p>
              )}
              
              <div className="border-t border-gray-200 pt-4">
                <div className="flex justify-between text-lg font-bold text-gray-900">
                  <span>Total</span>
                  <span>{formatCurrency(total)}</span>
                </div>
              </div>
            </div>
            
            <button
              className="w-full btn-primary mt-6 opacity-50 cursor-not-allowed"
              disabled
            >
              Checkout (Coming Soon)
            </button>
            
            <div className="mt-4 text-center">
              <Link
                to="/category/all-products"
                className="text-accent-500 hover:text-accent-600 font-medium focus-visible:ring-2 focus-visible:ring-accent-500 rounded px-2 py-1"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;