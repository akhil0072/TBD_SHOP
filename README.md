# Aayara - Premium Women's Indian Ethnic Fashion E-Commerce

A luxurious, modern e-commerce platform for women's Indian ethnic wear, built with React and Tailwind CSS. Inspired by premium fashion retailers, this application offers an elegant shopping experience for sarees, lehengas, gowns, and more.

## Features

### Core Pages
- **Homepage**: Hero carousel, new arrivals, category showcase, bridal edit, testimonials
- **Category Hub**: All women's categories with beautiful tiles and descriptions
- **Category Listing**: Advanced filtering (occasion, color, size, fabric, work, price), sorting options
- **Product Detail**: Image gallery, size selection, custom tailoring info, recommendations
- **Bridal & Trousseau**: Complete bridal collection with stylist booking
- **Customer Stories**: Real bride testimonials and photo gallery

### Components
- **Header**: Sticky navigation with mega-menu dropdown, search, wishlist, cart
- **Footer**: Multi-column footer with links, newsletter signup, social media
- **ProductCard**: Hover effects, badges, ratings, wishlist button
- **Carousel**: Auto-playing image slider with navigation
- **FilterSidebar**: Comprehensive filtering with mobile drawer
- **TestimonialCard**: Customer review cards with ratings

### Design System
- **Color Palette**: Maroon, Gold, Blush, Ivory - creating a luxurious feel
- **Typography**: Playfair Display (serif) for headings, Inter (sans-serif) for body
- **Custom Components**: Pre-styled buttons, badges, cards with consistent design
- **Responsive**: Fully responsive design optimized for mobile, tablet, and desktop

### Data
- 15+ mock products across multiple categories
- Curated collections (New Arrivals, Bridal Edit, Saree Edit, etc.)
- Customer testimonials and reviews
- Rich product metadata (fabric, work, occasion, sizes, etc.)

## Tech Stack

- **React 19.2.0**: Latest React with modern features
- **React Router DOM 7.1.3**: Client-side routing
- **Tailwind CSS 4.1.18**: Utility-first CSS framework with custom theme
- **Vite 7.2.4**: Fast build tool and dev server
- **Google Fonts**: Playfair Display & Inter

## Project Structure

```
src/
├── components/           # Reusable UI components
│   ├── Header.jsx
│   ├── Footer.jsx
│   ├── ProductCard.jsx
│   ├── Carousel.jsx
│   ├── FilterSidebar.jsx
│   └── TestimonialCard.jsx
├── pages/               # Main application pages
│   ├── HomePage.jsx
│   ├── CategoryHubPage.jsx
│   ├── CategoryListingPage.jsx
│   ├── ProductDetailPage.jsx
│   ├── BridalPage.jsx
│   └── CustomerStoriesPage.jsx
├── data/                # Mock data and constants
│   └── products.js
├── App.jsx             # Main app with routing
├── main.jsx            # App entry point
└── index.css           # Global styles with Tailwind
```

## Getting Started

### Prerequisites
- Node.js (v18 or higher recommended)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Key Routes

- `/` - Homepage
- `/categories` - Category hub with all women's categories
- `/category/:slug` - Category listing (e.g., `/category/sarees`)
- `/product/:slug` - Product detail page
- `/bridal` - Bridal & trousseau collection
- `/customer-stories` - Customer testimonials and stories

## Category Slugs

- `sarees` - Saree collection
- `lehengas` - Lehenga collection
- `gowns` - Gown collection
- `salwar-suits` - Salwar suits and Anarkalis
- `kurtis` - Kurti collection
- `coord-sets` - Co-ord sets
- `bridal-wear` - Bridal collection
- `all` - All products

## Customization

### Colors
Edit `tailwind.config.js` to customize the color palette:
- `maroon` - Primary brand color
- `gold` - Accent color for CTAs
- `blush` - Secondary accent
- `ivory` - Background tints

### Fonts
The project uses Google Fonts (Playfair Display & Inter). To change fonts, update:
1. Import in `src/index.css`
2. Font family in `tailwind.config.js`

### Products
Add or modify products in `src/data/products.js`. Each product should include:
- Basic info (id, name, slug, category, price)
- Images array
- Attributes (color, size, fabric, work, occasion)
- Flags (bestseller, readyToShip)
- Metadata (rating, reviews, description)

## Design Inspiration

This project draws inspiration from premium fashion e-commerce sites like:
- Kalki Fashion (women's ethnic wear focus)
- Nykaa Fashion (filter and sorting patterns)
- Apple.com (clean, minimal UI approach)

## Features to Add

Future enhancements could include:
- Shopping cart functionality
- User authentication
- Wishlist management
- Product search with autocomplete
- Payment integration
- Order tracking
- Size customization form
- Virtual try-on
- Chat support
- Multi-language support

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is for educational and demonstration purposes.

## Credits

- Images: Unsplash (placeholder images)
- Icons: Heroicons (via SVG)
- Fonts: Google Fonts

---

Built with ❤️ for showcasing modern e-commerce design patterns.
