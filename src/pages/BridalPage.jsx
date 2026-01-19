import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { products, collections } from '../data/products';

const BridalPage = () => {
  const bridalProducts = products.filter(
    (p) => p.subCategory === 'Bridal' || p.subCategory === 'Reception'
  );

  const bridalCategories = [
    {
      title: 'Bridal Lehengas',
      description: 'Exquisite lehengas for your wedding day',
      image: 'https://images.unsplash.com/photo-1595777216528-071e0127ccfa?w=800',
      link: '/category/lehengas?occasion=bridal',
    },
    {
      title: 'Reception Gowns',
      description: 'Elegant gowns for your special evening',
      image: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=800',
      link: '/category/gowns?occasion=reception',
    },
    {
      title: 'Bridal Sarees',
      description: 'Traditional sarees with regal elegance',
      image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800',
      link: '/category/sarees?occasion=bridal',
    },
    {
      title: 'Mehendi & Sangeet',
      description: 'Vibrant outfits for pre-wedding celebrations',
      image: 'https://images.unsplash.com/photo-1610030469869-114667c0e219?w=800',
      link: '/category/lehengas?occasion=mehendi',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[600px] md:h-[700px]">
        <img
          src="https://images.unsplash.com/photo-1606800052052-452f900ba37c?w=1600"
          alt="Bridal Collection"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/30 flex items-center">
          <div className="max-w-7xl mx-auto px-4 w-full">
            <div className="max-w-2xl">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-white mb-6">
                The Bridal Edit
              </h1>
              <p className="text-xl md:text-2xl text-white/90 mb-8">
                Discover our curated collection of bridal wear, crafted for the most important day of your life
              </p>
              <Link to="#collections" className="btn-gold inline-block text-lg">
                Explore Collections
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="max-w-7xl mx-auto px-4 py-16 text-center">
        <h2 className="section-heading">Your Dream Wedding Awaits</h2>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          From the grandeur of your wedding day to the elegance of your reception, we have everything you need
          to look absolutely stunning. Each piece is carefully crafted with intricate details and luxurious fabrics.
        </p>
      </section>

      {/* Bridal Categories */}
      <section id="collections" className="bg-ivory-50 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {bridalCategories.map((category, index) => (
              <Link
                key={index}
                to={category.link}
                className="group relative overflow-hidden rounded-lg shadow-soft hover:shadow-soft-lg transition-shadow"
              >
                <div className="aspect-[4/3]">
                  <img
                    src={category.image}
                    alt={category.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex items-end">
                  <div className="p-8 w-full">
                    <h3 className="text-3xl font-serif font-bold text-white mb-2">
                      {category.title}
                    </h3>
                    <p className="text-white/90 mb-4">{category.description}</p>
                    <div className="flex items-center text-gold-300 font-medium">
                      Shop Now
                      <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Bridal Collection */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="section-heading">Featured Bridal Pieces</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Handpicked ensembles that embody timeless elegance
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {bridalProducts.slice(0, 8).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="text-center mt-10">
          <Link to="/category/bridal-wear" className="btn-primary">
            View All Bridal Wear
          </Link>
        </div>
      </section>

      {/* Trousseau Planning */}
      <section className="bg-gradient-to-br from-maroon-50 to-blush-50 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-maroon-900 mb-6">
                Complete Trousseau Planning
              </h2>
              <p className="text-lg text-gray-700 mb-6">
                Let us help you curate the perfect bridal trousseau. From your wedding day ensemble to outfits
                for every pre and post-wedding celebration.
              </p>
              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-maroon-700 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Wedding Day Outfit</h3>
                    <p className="text-gray-600 text-sm">Your dream bridal lehenga or saree</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-maroon-700 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Pre-Wedding Functions</h3>
                    <p className="text-gray-600 text-sm">Mehendi, sangeet, and engagement outfits</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-maroon-700 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Reception & Beyond</h3>
                    <p className="text-gray-600 text-sm">Elegant gowns and sarees for special occasions</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1595777216528-071e0127ccfa?w=800"
                alt="Trousseau"
                className="rounded-lg shadow-soft-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Bridal Stylist Booking */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="bg-maroon-900 rounded-2xl overflow-hidden shadow-soft-lg">
          <div className="grid md:grid-cols-2">
            <div className="p-8 md:p-12 text-white">
              <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">
                Book Your Bridal Stylist
              </h2>
              <p className="text-white/90 mb-8">
                Schedule a personalized consultation with our expert bridal stylists. Available for virtual
                appointments or in-store visits.
              </p>

              <form className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Your Name</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 rounded bg-white/10 border border-white/20 text-white placeholder-white/60 focus:outline-none focus:border-gold-300"
                    placeholder="Enter your name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Email</label>
                  <input
                    type="email"
                    className="w-full px-4 py-3 rounded bg-white/10 border border-white/20 text-white placeholder-white/60 focus:outline-none focus:border-gold-300"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Phone</label>
                  <input
                    type="tel"
                    className="w-full px-4 py-3 rounded bg-white/10 border border-white/20 text-white placeholder-white/60 focus:outline-none focus:border-gold-300"
                    placeholder="+91 XXXXX XXXXX"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Wedding Date</label>
                  <input
                    type="date"
                    className="w-full px-4 py-3 rounded bg-white/10 border border-white/20 text-white focus:outline-none focus:border-gold-300"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Appointment Type</label>
                  <select className="w-full px-4 py-3 rounded bg-white/10 border border-white/20 text-white focus:outline-none focus:border-gold-300">
                    <option value="virtual">Virtual Consultation</option>
                    <option value="instore">In-Store Visit</option>
                  </select>
                </div>

                <button type="submit" className="w-full btn-gold">
                  Book Appointment
                </button>
              </form>
            </div>

            <div className="hidden md:block">
              <img
                src="https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=800"
                alt="Bridal Consultation"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BridalPage;
