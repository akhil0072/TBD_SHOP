import { useState } from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeMegaMenu, setActiveMegaMenu] = useState(null);

  const navigation = {
    sarees: {
      title: 'Sarees',
      link: '/category/sarees',
      items: [
        { name: 'Silk Sarees', link: '/category/sarees?type=silk' },
        { name: 'Designer Sarees', link: '/category/sarees?type=designer' },
        { name: 'Bridal Sarees', link: '/category/sarees?occasion=bridal' },
        { name: 'Party Wear', link: '/category/sarees?occasion=party' },
        { name: 'Banarasi', link: '/category/sarees?type=banarasi' },
        { name: 'Kanjeevaram', link: '/category/sarees?type=kanjeevaram' },
      ],
    },
    lehengas: {
      title: 'Lehengas',
      link: '/category/lehengas',
      items: [
        { name: 'Bridal Lehengas', link: '/category/lehengas?occasion=bridal' },
        { name: 'Engagement Lehengas', link: '/category/lehengas?occasion=engagement' },
        { name: 'Reception Lehengas', link: '/category/lehengas?occasion=reception' },
        { name: 'Mehendi Lehengas', link: '/category/lehengas?occasion=mehendi' },
        { name: 'Sangeet Lehengas', link: '/category/lehengas?occasion=sangeet' },
        { name: 'Party Lehengas', link: '/category/lehengas?occasion=party' },
      ],
    },
    suitsKurtis: {
      title: 'Suits & Kurtis',
      link: '/category/salwar-suits',
      items: [
        { name: 'Anarkali Suits', link: '/category/salwar-suits?type=anarkali' },
        { name: 'Palazzo Suits', link: '/category/salwar-suits?type=palazzo' },
        { name: 'Straight Kurtis', link: '/category/kurtis?type=straight' },
        { name: 'A-Line Kurtis', link: '/category/kurtis?type=aline' },
        { name: 'Designer Suits', link: '/category/salwar-suits?type=designer' },
      ],
    },
    gowns: {
      title: 'Gowns',
      link: '/category/gowns',
      items: [
        { name: 'Reception Gowns', link: '/category/gowns?occasion=reception' },
        { name: 'Cocktail Gowns', link: '/category/gowns?occasion=cocktail' },
        { name: 'Party Gowns', link: '/category/gowns?occasion=party' },
        { name: 'Engagement Gowns', link: '/category/gowns?occasion=engagement' },
      ],
    },
    bridal: {
      title: 'Bridal',
      link: '/bridal',
      items: [
        { name: 'Bridal Lehengas', link: '/bridal?category=lehenga' },
        { name: 'Bridal Sarees', link: '/bridal?category=saree' },
        { name: 'Reception Gowns', link: '/bridal?category=gown' },
        { name: 'Trousseau Collections', link: '/bridal?category=trousseau' },
        { name: 'Book Bridal Stylist', link: '/bridal-appointment' },
      ],
    },
  };

  return (
    <>
      <header className="sticky top-0 z-50 bg-white shadow-sm">
        {/* Top Bar */}
        <div className="bg-maroon-800 text-white text-xs py-2">
          <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
            <p>Free shipping on orders above ₹5000</p>
            <div className="flex gap-4">
              <button className="hover:text-gold-300">Track Order</button>
              <button className="hover:text-gold-300">USD • EN</button>
            </div>
          </div>
        </div>

        {/* Main Header */}
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center">
              <h1 className="text-2xl md:text-3xl font-serif font-bold text-maroon-800">
                Aayara
              </h1>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8">
              {Object.entries(navigation).map(([key, menu]) => (
                <div
                  key={key}
                  className="relative"
                  onMouseEnter={() => setActiveMegaMenu(key)}
                  onMouseLeave={() => setActiveMegaMenu(null)}
                >
                  <Link
                    to={menu.link}
                    className="text-gray-700 hover:text-maroon-700 font-medium transition-colors"
                  >
                    {menu.title}
                  </Link>
                </div>
              ))}
            </nav>

            {/* Right Icons */}
            <div className="flex items-center gap-4">
              <button className="p-2 hover:text-maroon-700">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>

              <Link to="/wishlist" className="p-2 hover:text-maroon-700">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </Link>

              <Link to="/account" className="p-2 hover:text-maroon-700">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </Link>

              <Link to="/cart" className="p-2 hover:text-maroon-700 relative">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
                <span className="absolute -top-1 -right-1 bg-maroon-700 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  0
                </span>
              </Link>

              <button
                className="lg:hidden p-2"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Mega Menu Dropdown */}
        {activeMegaMenu && (
          <div
            className="hidden lg:block absolute left-0 right-0 bg-white border-t shadow-lg"
            onMouseEnter={() => setActiveMegaMenu(activeMegaMenu)}
            onMouseLeave={() => setActiveMegaMenu(null)}
          >
            <div className="max-w-7xl mx-auto px-4 py-8">
              <div className="grid grid-cols-3 gap-8">
                {navigation[activeMegaMenu].items.map((item, index) => (
                  <Link
                    key={index}
                    to={item.link}
                    className="text-gray-700 hover:text-maroon-700 hover:translate-x-1 transition-all"
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="fixed inset-0 bg-black/50" onClick={() => setIsMobileMenuOpen(false)} />
          <div className="fixed right-0 top-0 bottom-0 w-80 bg-white shadow-xl overflow-y-auto">
            <div className="p-4">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-serif font-bold text-maroon-800">Menu</h2>
                <button onClick={() => setIsMobileMenuOpen(false)}>
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <nav className="space-y-6">
                {Object.entries(navigation).map(([key, menu]) => (
                  <div key={key}>
                    <Link
                      to={menu.link}
                      className="text-lg font-semibold text-gray-900 block mb-3"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {menu.title}
                    </Link>
                    <div className="space-y-2 pl-4">
                      {menu.items.map((item, index) => (
                        <Link
                          key={index}
                          to={item.link}
                          className="text-gray-600 hover:text-maroon-700 block"
                          onClick={() => setIsMobileMenuOpen(false)}
                        >
                          {item.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}
              </nav>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;
