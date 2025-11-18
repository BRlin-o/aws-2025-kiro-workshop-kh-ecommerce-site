import { products } from '../data/products';
import ProductCard from '../components/ProductCard';
import './Home.css';

const Home = ({ onViewProduct }) => {
  return (
    <div className="home">
      <div className="hero">
        <h1>Welcome to ShopHub</h1>
        <p>Discover amazing products at great prices</p>
      </div>
      <div className="products-grid">
        {products.map(product => (
          <ProductCard
            key={product.id}
            product={product}
            onViewDetails={onViewProduct}
          />
        ))}
      </div>
    </div>
  );
};

export default Home;
