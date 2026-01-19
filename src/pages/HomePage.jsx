import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import Carousel from '../components/Carousel';
import TestimonialCard from '../components/TestimonialCard';
import { products, collections, testimonials } from '../data/products';

const HomePage = () => {
  const getProductsByIds = (ids) => {
    return ids.map(id => products.find(p => p.id === id)).filter(Boolean);
  };

  const heroSlides = [
    <div key="1" className="relative h-[500px] md:h-[600px] lg:h-[700px]">
      <img
        src="https://images.unsplash.com/photo-1595777216528-071e0127ccfa?w=1600"
        alt="Bridal Collection"
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent flex items-center">
        <div className="max-w-7xl mx-auto px-4 w-full">
          <div className="max-w-xl">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white mb-4">
              The Bridal Edit
            </h2>
            <p className="text-lg md:text-xl text-white/90 mb-8">
              Discover exquisite bridal wear crafted for your special day
            </p>
            <Link to="/bridal" className="btn-gold inline-block">
              Explore Collection
            </Link>
          </div>
        </div>
      </div>
    </div>,
    <div key="2" className="relative h-[500px] md:h-[600px] lg:h-[700px]">
      <img
        src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=1600"
        alt="Saree Collection"
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent flex items-center">
        <div className="max-w-7xl mx-auto px-4 w-full">
          <div className="max-w-xl">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white mb-4">
              Timeless Sarees
            </h2>
            <p className="text-lg md:text-xl text-white/90 mb-8">
              Handpicked silk and designer sarees for every occasion
            </p>
            <Link to="/category/sarees" className="btn-gold inline-block">
              Shop Sarees
            </Link>
          </div>
        </div>
      </div>
    </div>,
    <div key="3" className="relative h-[500px] md:h-[600px] lg:h-[700px]">
      <img
        src="https://images.unsplash.com/photo-1606800052052-452f900ba37c?w=1600"
        alt="Lehenga Collection"
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent flex items-center">
        <div className="max-w-7xl mx-auto px-4 w-full">
          <div className="max-w-xl">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white mb-4">
              Festive Lehengas
            </h2>
            <p className="text-lg md:text-xl text-white/90 mb-8">
              Stunning lehengas for weddings and celebrations
            </p>
            <Link to="/category/lehengas" className="btn-gold inline-block">
              Shop Lehengas
            </Link>
          </div>
        </div>
      </div>
    </div>,
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Carousel */}
      <Carousel slides={heroSlides} />

      {/* New Arrivals */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="section-heading">New Arrivals</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Discover the latest additions to our collection
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {getProductsByIds(collections.newArrivals).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="text-center mt-10">
          <Link to="/category/all" className="btn-secondary">
            View All Products
          </Link>
        </div>
      </section>

      {/* Shop by Category */}
      <section className="bg-ivory-50 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="section-heading">Shop by Category</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Explore our curated collections for every occasion
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Link to="/category/sarees" className="group relative overflow-hidden rounded-lg shadow-soft hover:shadow-soft-lg transition-shadow">
              <div className="aspect-[3/4]">
                <img
                  src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600"
                  alt="Sarees"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end">
                <div className="p-6 w-full">
                  <h3 className="text-2xl font-serif font-bold text-white mb-2">Sarees</h3>
                  <p className="text-white/90 text-sm">Timeless elegance</p>
                </div>
              </div>
            </Link>

            <Link to="/category/lehengas" className="group relative overflow-hidden rounded-lg shadow-soft hover:shadow-soft-lg transition-shadow">
              <div className="aspect-[3/4]">
                <img
                  src="https://images.unsplash.com/photo-1595777216528-071e0127ccfa?w=600"
                  alt="Lehengas"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end">
                <div className="p-6 w-full">
                  <h3 className="text-2xl font-serif font-bold text-white mb-2">Lehengas</h3>
                  <p className="text-white/90 text-sm">Bridal & festive wear</p>
                </div>
              </div>
            </Link>

            <Link to="/category/gowns" className="group relative overflow-hidden rounded-lg shadow-soft hover:shadow-soft-lg transition-shadow">
              <div className="aspect-[3/4]">
                <img
                  src="https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=600"
                  alt="Gowns"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end">
                <div className="p-6 w-full">
                  <h3 className="text-2xl font-serif font-bold text-white mb-2">Gowns</h3>
                  <p className="text-white/90 text-sm">Contemporary elegance</p>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Bridal Edit */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="section-heading">The Bridal Edit</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Exquisite ensembles for your most special day
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {getProductsByIds(collections.bridalEdit).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="text-center mt-10">
          <Link to="/bridal" className="btn-primary">
            View Bridal Collection
          </Link>
        </div>
      </section>

      {/* Featured Banner */}
      <section className="relative h-96 md:h-[500px]">
        <img
          src="https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=1600"
          alt="Ready to Ship"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-maroon-900/60 flex items-center justify-center">
          <div className="text-center text-white px-4">
            <h2 className="text-3xl md:text-5xl font-serif font-bold mb-4">
              Ready to Ship
            </h2>
            <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto">
              Discover our collection of instantly available pieces, perfect for last-minute celebrations
            </p>
            <Link to="/category/all?readyToShip=true" className="btn-gold inline-block">
              Shop Now
            </Link>
          </div>
        </div>
      </section>

      {/* Customer Testimonials */}
      <section className="bg-ivory-50 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="section-heading">What Our Brides Say</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Real stories from our beautiful customers
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial) => (
              <TestimonialCard key={testimonial.id} testimonial={testimonial} />
            ))}
          </div>

          <div className="text-center mt-10">
            <Link to="/customer-stories" className="btn-secondary">
              View More Stories
            </Link>
          </div>
        </div>
      </section>

      {/* Bridal Stylist CTA */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="bg-gradient-to-r from-maroon-800 to-maroon-900 rounded-2xl overflow-hidden shadow-soft-lg">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="p-8 md:p-12">
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-4">
                Book a Bridal Stylist
              </h2>
              <p className="text-white/90 mb-6">
                Get personalized styling advice from our expert team. Virtual or in-store appointments available.
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center text-white/90">
                  <svg className="w-5 h-5 text-gold-400 mr-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  One-on-one consultation
                </li>
                <li className="flex items-center text-white/90">
                  <svg className="w-5 h-5 text-gold-400 mr-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  Complete trousseau planning
                </li>
                <li className="flex items-center text-white/90">
                  <svg className="w-5 h-5 text-gold-400 mr-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  Custom fitting services
                </li>
              </ul>
              <Link to="/bridal-appointment" className="btn-gold inline-block">
                Book Appointment
              </Link>
            </div>
            <div className="h-full min-h-[300px] md:min-h-[400px]">
              <img
                src="https://images.unsplash.com/photo-1606800052052-452f900ba37c?w=800"
                alt="Bridal Stylist"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
