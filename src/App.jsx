import { useState } from 'react';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import './App.css';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedProduct, setSelectedProduct] = useState(null);

  const handleNavigate = (page) => {
    setCurrentPage(page);
    setSelectedProduct(null);
  };

  const handleViewProduct = (product) => {
    setSelectedProduct(product);
    setCurrentPage('product');
  };

  const renderPage = () => {
    if (currentPage === 'product' && selectedProduct) {
      return (
        <ProductDetail
          product={selectedProduct}
          onBack={() => handleNavigate('home')}
        />
      );
    }
    if (currentPage === 'cart') {
      return <Cart />;
    }
    return <Home onViewProduct={handleViewProduct} />;
  };

  return (
    <CartProvider>
      <div className="app">
        <Navbar currentPage={currentPage} onNavigate={handleNavigate} />
        <main className="main-content">
          {renderPage()}
        </main>
      </div>
    </CartProvider>
  );
}

export default App;
