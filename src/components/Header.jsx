import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import useCartStore from '../store/cart';
import worthmartLogo from '../public/asserts/worthmart_daylight.png';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const itemCount = useCartStore((state) => state.itemCount);
  
  const navigation = [
    { name: 'Shop All', href: '/category/all-products' },
    { name: 'Kitchen', href: '/category/kitchen' },
    { name: 'Bath', href: '/category/bath' },
    { name: 'On the Go', href: '/category/on-the-go' },
    { name: 'Our Mission', href: '/mission' },
    { name: 'FAQ', href: '/faq' },
  ];
  
  const isActive = (href) => location.pathname === href;
  
  return (
    <header className="sticky top-0 z-40 bg-white/70 backdrop-blur border-b border-gray-100">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 -ml-2 text-gray-600 hover:text-gray-900 focus-visible:ring-2 focus-visible:ring-accent-500 rounded"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-expanded={isMobileMenuOpen}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
          
          {/* Logo */}
          <Link 
            to="/" 
            className="flex items-center font-bold text-xl text-gray-900 hover:text-accent-500 hover:scale-105 transition-all duration-200 focus-visible:ring-2 focus-visible:ring-accent-500 rounded px-2 py-1"
          >
            <img src={worthmartLogo} alt="Worthy Mart Logo" className="h-8 w-auto mr-2" style={{display: 'inline-block', verticalAlign: 'middle'}} />
            WorthyMart
          </Link>
          
          {/* Desktop Navigation */}
          {/* <div className="hidden md:flex space-x-8">
            {navigation.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className={`text-sm font-medium transition-all duration-200 hover:text-accent-500 hover:scale-105 focus-visible:ring-2 focus-visible:ring-accent-500 rounded px-2 py-1 ${
                  isActive(item.href) 
                    ? 'text-accent-500 border-b-2 border-accent-500' 
                    : 'text-gray-600'
                }`}
                aria-current={isActive(item.href) ? 'page' : undefined}
              >
                {item.name}
              </Link>
            ))}
          </div> */}
          
          {/* Cart & Login */}
          <div className="flex items-center space-x-4">
            <Link
              to="/cart"
              className="relative p-2 text-gray-600 hover:text-gray-900 hover:scale-110 transition-all duration-200 focus-visible:ring-2 focus-visible:ring-accent-500 rounded"
              aria-label={`Cart with ${itemCount} items`}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M17 13v6a2 2 0 01-2 2H9a2 2 0 01-2-2v-6" />
              </svg>
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-accent-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-medium animate-bounce-subtle">
                  {itemCount > 99 ? '99+' : itemCount}
                </span>
              )}
            </Link>
            <Link
              to="/login"
              className="p-2 text-gray-600 hover:text-gray-900 hover:scale-110 transition-all duration-200 focus-visible:ring-2 focus-visible:ring-accent-500 rounded"
              aria-label="Login"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </Link>
          </div>
        </div>
        
        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 py-4 border-t border-gray-100 animate-slide-down">
            <div className="flex flex-col space-y-4">
              {navigation.map((item) => (
                <Link
                  key={item.href}
                  to={item.href}
                  className={`text-base font-medium py-2 transition-colors hover:text-accent-500 focus-visible:ring-2 focus-visible:ring-accent-500 rounded px-2 ${
                    isActive(item.href) ? 'text-accent-500' : 'text-gray-600'
                  }`}
                  onClick={() => setIsMobileMenuOpen(false)}
                  aria-current={isActive(item.href) ? 'page' : undefined}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;