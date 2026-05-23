import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import products from '../data/products';
import useCartStore from '../store/cartStore';
import './Shop.css';

function Shop() {
  const items = useCartStore((state) => state.items);
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <main className="shop-page" id="shop-page">
      <section className="shop-hero">
        <div className="container">
          <h1 className="shop-hero-title">New Collection</h1>
          <p className="shop-hero-subtitle">Discover our latest arrivals — crafted with precision and timeless elegance.</p>
        </div>
      </section>

      <section className="shop-products container">
        <div className="shop-header">
          <h2 className="shop-section-title">All Products</h2>
          {totalItems > 0 && (
            <Link to="/checkout" className="go-to-checkout" id="go-checkout-btn">
              Go to Checkout ({totalItems}) →
            </Link>
          )}
        </div>
        <div className="products-grid" id="products-grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </main>
  );
}

export default Shop;
