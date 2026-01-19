import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';

const ProductDetailPage = () => {
  const { slug } = useParams();
  const product = products.find((p) => p.slug === slug);

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [activeAccordion, setActiveAccordion] = useState('description');

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Product not found</h1>
          <Link to="/" className="text-maroon-700 hover:underline">
            Return to homepage
          </Link>
        </div>
      </div>
    );
  }

  // Get related products (same category, different product)
  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const toggleAccordion = (section) => {
    setActiveAccordion(activeAccordion === section ? null : section);
  };

  const AccordionSection = ({ title, content, section }) => (
    <div className="border-b border-gray-200">
      <button
        onClick={() => toggleAccordion(section)}
        className="w-full py-4 flex justify-between items-center hover:text-maroon-700 transition-colors"
      >
        <span className="font-semibold text-left">{title}</span>
        <svg
          className={`w-5 h-5 transition-transform ${
            activeAccordion === section ? 'rotate-180' : ''
          }`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      {activeAccordion === section && (
        <div className="pb-4 text-gray-700">{content}</div>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Breadcrumb */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Link to="/" className="hover:text-maroon-700">Home</Link>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <Link to={`/category/${product.category.toLowerCase()}`} className="hover:text-maroon-700">
              {product.category}
            </Link>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <span className="text-gray-900">{product.name}</span>
          </div>
        </div>
      </div>

      {/* Product Details */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Image Gallery */}
          <div className="space-y-4">
            {/* Main Image */}
            <div className="aspect-[3/4] bg-white rounded-lg overflow-hidden shadow-soft">
              <img
                src={product.images[selectedImage]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Thumbnails */}
            <div className="grid grid-cols-4 gap-4">
              {product.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`aspect-[3/4] rounded-lg overflow-hidden ${
                    selectedImage === index
                      ? 'ring-2 ring-maroon-700'
                      : 'ring-1 ring-gray-200 hover:ring-gray-300'
                  }`}
                >
                  <img
                    src={image}
                    alt={`${product.name} view ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div>
            <div className="bg-white rounded-lg p-6 md:p-8 shadow-soft">
              {/* Badges */}
              <div className="flex flex-wrap gap-2 mb-4">
                {product.bestseller && <span className="badge-bestseller">Bestseller</span>}
                {product.readyToShip && <span className="badge bg-green-100 text-green-800">Ready to Ship</span>}
                {product.subCategory === 'Bridal' && <span className="badge-bridal">Bridal</span>}
              </div>

              <h1 className="text-3xl md:text-4xl font-serif font-bold text-maroon-900 mb-4">
                {product.name}
              </h1>

              {/* Rating */}
              <div className="flex items-center gap-3 mb-6">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      className={`w-5 h-5 ${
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
                <span className="text-gray-600">
                  {product.rating} ({product.reviewsCount} reviews)
                </span>
              </div>

              {/* Price */}
              <div className="mb-8">
                <p className="text-4xl font-bold text-maroon-800">
                  ₹{product.price.toLocaleString('en-IN')}
                </p>
                <p className="text-sm text-gray-600 mt-1">Inclusive of all taxes</p>
              </div>

              {/* Product Details */}
              <div className="space-y-4 mb-8">
                <div className="flex items-center justify-between py-3 border-b">
                  <span className="text-gray-600">Color</span>
                  <span className="font-medium">{product.color}</span>
                </div>
                <div className="flex items-center justify-between py-3 border-b">
                  <span className="text-gray-600">Fabric</span>
                  <span className="font-medium">{product.fabric}</span>
                </div>
                <div className="flex items-center justify-between py-3 border-b">
                  <span className="text-gray-600">Work</span>
                  <span className="font-medium">{product.work}</span>
                </div>
                <div className="flex items-center justify-between py-3 border-b">
                  <span className="text-gray-600">Occasion</span>
                  <span className="font-medium">{product.occasion}</span>
                </div>
              </div>

              {/* Size Selection */}
              {product.sizes.length > 1 && (
                <div className="mb-8">
                  <div className="flex justify-between items-center mb-3">
                    <label className="font-semibold text-gray-900">Select Size</label>
                    <Link to="/size-guide" className="text-sm text-maroon-700 hover:underline">
                      Size Guide
                    </Link>
                  </div>
                  <div className="grid grid-cols-4 gap-2">
                    {product.sizes.map((size) => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`py-2 px-4 border rounded font-medium transition-all ${
                          selectedSize === size
                            ? 'border-maroon-700 bg-maroon-50 text-maroon-700'
                            : 'border-gray-300 hover:border-maroon-700'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Actions */}
              <div className="space-y-3">
                <button className="w-full btn-primary text-lg">
                  Add to Cart
                </button>
                <button className="w-full btn-secondary text-lg">
                  Add to Wishlist
                </button>
              </div>

              {/* Shipping Info */}
              <div className="mt-6 space-y-3 text-sm">
                <div className="flex items-center gap-3 text-gray-700">
                  <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Free shipping on orders above ₹5000
                </div>
                <div className="flex items-center gap-3 text-gray-700">
                  <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Easy returns & exchange within 7 days
                </div>
                <div className="flex items-center gap-3 text-gray-700">
                  <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Custom tailoring available
                </div>
              </div>
            </div>

            {/* Accordions */}
            <div className="bg-white rounded-lg p-6 md:p-8 shadow-soft mt-6">
              <AccordionSection
                title="Description"
                section="description"
                content={
                  <div>
                    <p className="mb-4">{product.description}</p>
                    <p>
                      This exquisite {product.category.toLowerCase()} is crafted with premium {product.fabric.toLowerCase()}
                      featuring beautiful {product.work.toLowerCase()}. Perfect for {product.occasion.toLowerCase()},
                      this piece combines traditional craftsmanship with contemporary design.
                    </p>
                  </div>
                }
              />
              <AccordionSection
                title="Custom Tailoring"
                section="tailoring"
                content={
                  <div className="space-y-3">
                    <p>We offer custom tailoring services to ensure the perfect fit.</p>
                    <ul className="list-disc list-inside space-y-2">
                      <li>Professional measurement guidance</li>
                      <li>Expert tailoring by skilled craftsmen</li>
                      <li>Delivery within 15-20 days</li>
                      <li>Complementary alterations for minor adjustments</li>
                    </ul>
                  </div>
                }
              />
              <AccordionSection
                title="Shipping & Returns"
                section="shipping"
                content={
                  <div className="space-y-3">
                    <p><strong>Shipping:</strong></p>
                    <ul className="list-disc list-inside space-y-1">
                      <li>Free shipping on orders above ₹5000</li>
                      <li>Standard delivery: 5-7 business days</li>
                      <li>Express delivery: 2-3 business days</li>
                    </ul>
                    <p className="mt-3"><strong>Returns:</strong></p>
                    <ul className="list-disc list-inside space-y-1">
                      <li>7-day return policy</li>
                      <li>Product must be unused with tags intact</li>
                      <li>Free return pickup available</li>
                    </ul>
                  </div>
                }
              />
              <AccordionSection
                title="Care Instructions"
                section="care"
                content={
                  <ul className="list-disc list-inside space-y-2">
                    <li>Dry clean only</li>
                    <li>Do not bleach</li>
                    <li>Iron on low heat if needed</li>
                    <li>Store in a cool, dry place</li>
                    <li>Keep away from direct sunlight</li>
                  </ul>
                }
              />
            </div>
          </div>
        </div>

        {/* Complete the Look */}
        {relatedProducts.length > 0 && (
          <section className="mt-16">
            <h2 className="section-heading text-center mb-12">Complete the Look</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((relatedProduct) => (
                <ProductCard key={relatedProduct.id} product={relatedProduct} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default ProductDetailPage;
