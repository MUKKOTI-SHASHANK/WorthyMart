import { useState, useMemo, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import Breadcrumbs from '../components/Breadcrumbs';
import FiltersPanel from '../components/FiltersPanel';
import SortSelect from '../components/SortSelect';
import ProductGrid from '../components/ProductGrid';
import Pagination from '../components/Pagination';
import productsData from '../data/products.json';
import useFilterStore from '../store/filters';
import { filterByCategory, filterByPrice, filterBySizes, sortProducts, paginate } from '../utils/productUtils';

const Category = () => {
  const { slug } = useParams();
  const [currentPage, setCurrentPage] = useState(1);
  const [showFilters, setShowFilters] = useState(false);
  const { priceRange, sizes, sortKey, reset } = useFilterStore();
  
  const perPage = 12;
  
  // Reset filters when category changes
  useEffect(() => {
    reset();
    setCurrentPage(1);
  }, [slug, reset]);
  
  // Get category name
  const getCategoryName = (slug) => {
    const categoryMap = {
      'all-products': 'All Products',
      'kitchen': 'Kitchen',
      'bath': 'Bath',
      'on-the-go': 'On the Go',
    };
    return categoryMap[slug] || 'Products';
  };
  
  const categoryName = getCategoryName(slug);
  
  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let products = [...productsData];
    
    // Filter by category
    products = filterByCategory(products, slug);
    
    // Apply filters
    products = filterByPrice(products, priceRange);
    products = filterBySizes(products, sizes);
    
    // Sort products
    products = sortProducts(products, sortKey);
    
    return products;
  }, [slug, priceRange, sizes, sortKey]);
  
  // Paginate products
  const paginatedData = useMemo(() => {
    return paginate(filteredProducts, currentPage, perPage);
  }, [filteredProducts, currentPage, perPage]);
  
  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: categoryName },
  ];
  
  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  
  const handleLoadMore = () => {
    setCurrentPage(prev => prev + 1);
  };
  
  return (
    <div className="container mx-auto px-4 py-8">
      <Breadcrumbs items={breadcrumbs} />
      
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Filters - Desktop */}
        <div className="lg:w-1/4">
          <div className="hidden lg:block">
            <FiltersPanel />
          </div>
        </div>
        
        {/* Main Content */}
        <div className="lg:w-3/4">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">{categoryName}</h1>
              <p className="text-gray-600 mt-2">
                {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''}
              </p>
            </div>
            
            <div className="flex items-center space-x-4">
              {/* Mobile Filter Button */}
              <button
                onClick={() => setShowFilters(true)}
                className="lg:hidden btn-secondary flex items-center space-x-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                </svg>
                <span>Filters</span>
              </button>
              
              <SortSelect />
            </div>
          </div>
          
          {/* Product Grid */}
          <ProductGrid products={paginatedData.products} />
          
          {/* Pagination */}
          <Pagination
            currentPage={currentPage}
            totalPages={paginatedData.totalPages}
            onPageChange={handlePageChange}
            hasMore={paginatedData.hasMore}
            onLoadMore={handleLoadMore}
            type="pages"
          />
        </div>
      </div>
      
      {/* Mobile Filters */}
      {showFilters && (
        <FiltersPanel
          isMobile={true}
          onClose={() => setShowFilters(false)}
        />
      )}
    </div>
  );
};

export default Category;