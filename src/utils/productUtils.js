export const filterByCategory = (products, category) => {
  if (!category || category === 'all-products') return products;
  return products.filter(product => product.categories.includes(category));
};

export const filterByPrice = (products, priceRange) => {
  return products.filter(product => {
    const price = product.salePrice || product.price;
    return price >= priceRange[0] && price <= priceRange[1];
  });
};

export const filterBySizes = (products, sizes) => {
  if (sizes.length === 0) return products;
  return products.filter(product => 
    product.sizes && product.sizes.some(size => sizes.includes(size))
  );
};

export const sortProducts = (products, sortKey) => {
  const sortedProducts = [...products];
  
  switch (sortKey) {
    case 'price-asc':
      return sortedProducts.sort((a, b) => {
        const priceA = a.salePrice || a.price;
        const priceB = b.salePrice || b.price;
        return priceA - priceB;
      });
    case 'price-desc':
      return sortedProducts.sort((a, b) => {
        const priceA = a.salePrice || a.price;
        const priceB = b.salePrice || b.price;
        return priceB - priceA;
      });
    case 'newest':
      return sortedProducts.sort((a, b) => 
        new Date(b.createdAt) - new Date(a.createdAt)
      );
    case 'featured':
    default:
      return sortedProducts.sort((a, b) => {
        const aIsBestSeller = a.badges?.includes('Best Seller') ? 1 : 0;
        const bIsBestSeller = b.badges?.includes('Best Seller') ? 1 : 0;
        return bIsBestSeller - aIsBestSeller;
      });
  }
};

export const paginate = (products, page, perPage = 12) => {
  const startIndex = (page - 1) * perPage;
  const endIndex = startIndex + perPage;
  return {
    products: products.slice(startIndex, endIndex),
    hasMore: endIndex < products.length,
    totalPages: Math.ceil(products.length / perPage),
  };
};

export const getRelatedProducts = (products, currentProduct, limit = 4) => {
  const sameCategory = products.filter(product => 
    product.id !== currentProduct.id &&
    product.categories.some(cat => currentProduct.categories.includes(cat))
  );
  
  return sameCategory.slice(0, limit);
};