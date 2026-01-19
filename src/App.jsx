import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import CategoryHubPage from './pages/CategoryHubPage';
import CategoryListingPage from './pages/CategoryListingPage';
import ProductDetailPage from './pages/ProductDetailPage';
import BridalPage from './pages/BridalPage';
import CustomerStoriesPage from './pages/CustomerStoriesPage';

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/categories" element={<CategoryHubPage />} />
            <Route path="/category/:slug" element={<CategoryListingPage />} />
            <Route path="/product/:slug" element={<ProductDetailPage />} />
            <Route path="/bridal" element={<BridalPage />} />
            <Route path="/customer-stories" element={<CustomerStoriesPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
