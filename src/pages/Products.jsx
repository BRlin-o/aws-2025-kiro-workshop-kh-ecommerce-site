import ProductCard from '../components/ProductCard';

const products = [
  {
    id: 1,
    name: 'Wireless Headphones',
    description: 'High-quality sound with noise cancellation',
    price: 99.99,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop',
  },
  {
    id: 2,
    name: 'Smart Watch',
    description: 'Track your fitness and stay connected',
    price: 199.99,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop',
  },
  {
    id: 3,
    name: 'Laptop Backpack',
    description: 'Durable and spacious for all your gear',
    price: 49.99,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=300&fit=crop',
  },
  {
    id: 4,
    name: 'Bluetooth Speaker',
    description: 'Portable speaker with amazing bass',
    price: 79.99,
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=300&fit=crop',
  },
  {
    id: 5,
    name: 'Wireless Mouse',
    description: 'Ergonomic design for comfortable use',
    price: 29.99,
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=300&fit=crop',
  },
  {
    id: 6,
    name: 'USB-C Hub',
    description: 'Expand your connectivity options',
    price: 39.99,
    image: 'https://images.unsplash.com/photo-1625948515291-69613efd103f?w=400&h=300&fit=crop',
  },
];

const Products = () => {
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Our Products</h1>
      <div style={styles.grid}>
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 1rem',
  },
  title: {
    fontSize: '2.5rem',
    marginBottom: '2rem',
    textAlign: 'center',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
    gap: '2rem',
  },
};

export default Products;
