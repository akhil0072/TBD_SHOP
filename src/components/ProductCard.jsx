import { Link } from 'react-router-dom';
import { useState } from 'react';

const ProductCard = ({ product }) => {
  const [currentImage, setCurrentImage] = useState(0);

  return (
    <Link to={`/product/${product.slug}`} className="group block">
      <div className="card hover:shadow-soft-lg transition-shadow duration-300">
        <div
          className="relative aspect-[3/4] overflow-hidden bg-gray-100"
          onMouseEnter={() => setCurrentImage(1)}
          onMouseLeave={() => setCurrentImage(0)}
        >
          <img
            src={product.images[currentImage] || product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
          />

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-2">
            {product.bestseller && (
              <span className="badge-bestseller">Bestseller</span>
            )}
            {product.readyToShip && (
              <span className="badge bg-green-100 text-green-800">Ready to Ship</span>
            )}
            {product.subCategory === 'Bridal' && (
              <span className="badge-bridal">Bridal</span>
            )}
          </div>

          {/* Wishlist icon */}
          <button
            className="absolute top-3 right-3 w-10 h-10 bg-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-maroon-50"
            onClick={(e) => {
              e.preventDefault();
              // Add to wishlist logic
            }}
          >
            <svg className="w-5 h-5 text-maroon-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </button>
        </div>

        <div className="p-4">
          <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">
            {product.category}
          </p>
          <h3 className="text-base font-medium text-gray-900 mb-2 line-clamp-2 group-hover:text-maroon-700 transition-colors">
            {product.name}
          </h3>

          <div className="flex items-center gap-2 mb-2">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <svg
                  key={i}
                  className={`w-4 h-4 ${
                    i < Math.floor(product.rating)
                      ? 'text-gold-500'
                      : 'text-gray-300'
                  }`}
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <span className="text-xs text-gray-600">({product.reviewsCount})</span>
          </div>

          <div className="flex items-baseline gap-2">
            <p className="text-lg font-semibold text-maroon-800">
              ₹{product.price.toLocaleString('en-IN')}
            </p>
          </div>

          <p className="text-xs text-gray-600 mt-2">
            {product.color} • {product.fabric}
          </p>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
