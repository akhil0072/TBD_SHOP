import { useState, useEffect } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import FilterSidebar from '../components/FilterSidebar';
import { products } from '../data/products';

const CategoryListingPage = () => {
  const { slug } = useParams();
  const [searchParams] = useSearchParams();
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [sortBy, setSortBy] = useState('newest');
  const [filters, setFilters] = useState({
    occasion: [],
    color: [],
    size: [],
    fabric: [],
    work: [],
    price: [],
    readyToShip: false,
  });

  // Get category name from slug
  const getCategoryName = () => {
    const categoryMap = {
      'sarees': 'Saree',
      'lehengas': 'Lehenga',
      'gowns': 'Gown',
      'salwar-suits': 'Salwar Suit',
      'kurtis': 'Kurti',
      'coord-sets': 'Co-ord Set',
      'bridal-wear': 'Bridal',
      'all': 'All',
    };
    return categoryMap[slug] || 'All Products';
  };

  // Filter products based on category and filters
  const getFilteredProducts = () => {
    let filtered = products;

    // Filter by category
    if (slug && slug !== 'all') {
      const categoryName = getCategoryName();
      filtered = filtered.filter((p) => {
        if (slug === 'bridal-wear') {
          return p.subCategory === 'Bridal';
        }
        return p.category === categoryName;
      });
    }

    // Apply filters
    if (filters.occasion.length > 0) {
      filtered = filtered.filter((p) =>
        filters.occasion.some((occ) => p.occasion.includes(occ))
      );
    }

    if (filters.color.length > 0) {
      filtered = filtered.filter((p) =>
        filters.color.some((color) => p.color.includes(color))
      );
    }

    if (filters.size.length > 0) {
      filtered = filtered.filter((p) =>
        p.sizes.some((size) => filters.size.includes(size))
      );
    }

    if (filters.fabric.length > 0) {
      filtered = filtered.filter((p) =>
        filters.fabric.some((fabric) => p.fabric.includes(fabric))
      );
    }

    if (filters.work.length > 0) {
      filtered = filtered.filter((p) =>
        filters.work.some((work) => p.work.includes(work))
      );
    }

    if (filters.price.length > 0) {
      filtered = filtered.filter((p) => {
        return filters.price.some((range) => {
          const [min, max] = range.split('-').map(Number);
          return p.price >= min && p.price <= max;
        });
      });
    }

    if (filters.readyToShip) {
      filtered = filtered.filter((p) => p.readyToShip);
    }

    // Sort products
    switch (sortBy) {
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'bestselling':
        filtered.sort((a, b) => (b.bestseller ? 1 : 0) - (a.bestseller ? 1 : 0));
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      default:
        // newest - already in default order
        break;
    }

    return filtered;
  };

  const handleFilterChange = (filterKey, value) => {
    if (filterKey === 'clear') {
      setFilters({
        occasion: [],
        color: [],
        size: [],
        fabric: [],
        work: [],
        price: [],
        readyToShip: false,
      });
      return;
    }

    if (filterKey === 'readyToShip') {
      setFilters((prev) => ({ ...prev, readyToShip: value }));
      return;
    }

    setFilters((prev) => {
      const currentValues = prev[filterKey] || [];
      const newValues = currentValues.includes(value)
        ? currentValues.filter((v) => v !== value)
        : [...currentValues, value];
      return { ...prev, [filterKey]: newValues };
    });
  };

  const filteredProducts = getFilteredProducts();
  const activeFilterCount = Object.values(filters).flat().length + (filters.readyToShip ? 1 : 0);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Breadcrumb */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <a href="/" className="hover:text-maroon-700">Home</a>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <span className="text-gray-900 font-medium">{getCategoryName()}</span>
          </div>
        </div>
      </div>

      {/* Page Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <h1 className="text-3xl md:text-4xl font-serif font-bold text-maroon-900 mb-2">
            {getCategoryName()}
          </h1>
          <p className="text-gray-600">
            {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'}
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-[280px_1fr] gap-8">
          {/* Desktop Filter Sidebar */}
          <div className="hidden lg:block">
            <FilterSidebar
              filters={filters}
              onFilterChange={handleFilterChange}
              isMobile={false}
            />
          </div>

          {/* Products Section */}
          <div>
            {/* Toolbar */}
            <div className="bg-white rounded-lg p-4 mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <button
                onClick={() => setIsFilterOpen(true)}
                className="lg:hidden flex items-center gap-2 px-4 py-2 border border-gray-300 rounded hover:bg-gray-50"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                </svg>
                Filters
                {activeFilterCount > 0 && (
                  <span className="bg-maroon-700 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {activeFilterCount}
                  </span>
                )}
              </button>

              <div className="flex items-center gap-2">
                <label className="text-sm text-gray-600 whitespace-nowrap">Sort by:</label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-maroon-700"
                >
                  <option value="newest">Newest</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="bestselling">Bestselling</option>
                  <option value="rating">Highest Rated</option>
                </select>
              </div>
            </div>

            {/* Active Filters Pills */}
            {activeFilterCount > 0 && (
              <div className="bg-white rounded-lg p-4 mb-6">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm text-gray-600">Active filters:</span>
                  {Object.entries(filters).map(([key, values]) => {
                    if (key === 'readyToShip' && values) {
                      return (
                        <button
                          key="readyToShip"
                          onClick={() => handleFilterChange('readyToShip', false)}
                          className="px-3 py-1 bg-maroon-100 text-maroon-800 text-sm rounded-full flex items-center gap-1 hover:bg-maroon-200"
                        >
                          Ready to Ship
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        </button>
                      );
                    }
                    if (Array.isArray(values) && values.length > 0) {
                      return values.map((value) => (
                        <button
                          key={`${key}-${value}`}
                          onClick={() => handleFilterChange(key, value)}
                          className="px-3 py-1 bg-maroon-100 text-maroon-800 text-sm rounded-full flex items-center gap-1 hover:bg-maroon-200"
                        >
                          {value}
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        </button>
                      ));
                    }
                    return null;
                  })}
                  <button
                    onClick={() => handleFilterChange('clear')}
                    className="text-sm text-maroon-700 hover:text-maroon-900 underline"
                  >
                    Clear all
                  </button>
                </div>
              </div>
            )}

            {/* Products Grid */}
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-lg p-12 text-center">
                <svg className="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                </svg>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">No products found</h3>
                <p className="text-gray-600 mb-4">Try adjusting your filters or search criteria</p>
                <button
                  onClick={() => handleFilterChange('clear')}
                  className="btn-secondary"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filter Sidebar */}
      {isFilterOpen && (
        <FilterSidebar
          filters={filters}
          onFilterChange={handleFilterChange}
          isMobile={true}
          onClose={() => setIsFilterOpen(false)}
        />
      )}
    </div>
  );
};

export default CategoryListingPage;
