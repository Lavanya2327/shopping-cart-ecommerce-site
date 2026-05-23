import { useState } from 'react';
import useCartStore from '../store/cartStore';
import './ProductCard.css';

function ProductCard({ product }) {
  const addItem = useCartStore((state) => state.addItem);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    addItem(product, selectedSize, selectedColor);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="product-card" id={`product-card-${product.id}`}>
      <div className="product-image-wrapper">
        <img
          src={product.image}
          alt={product.name}
          className="product-image"
          loading="lazy"
        />
        <div className="product-overlay">
          <button
            className={`add-to-cart-btn ${added ? 'added' : ''}`}
            id={`add-to-cart-${product.id}`}
            onClick={handleAddToCart}
          >
            {added ? '✓ ADDED' : 'ADD TO CART'}
          </button>
        </div>
      </div>

      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-price">${product.price.toLocaleString()}.00</p>

        <div className="product-options">
          <div className="option-group">
            <label className="option-label">Size</label>
            <div className="option-pills">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  className={`pill ${selectedSize === size ? 'active' : ''}`}
                  onClick={() => setSelectedSize(size)}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div className="option-group">
            <label className="option-label">Color</label>
            <select
              className="color-select"
              value={selectedColor}
              onChange={(e) => setSelectedColor(e.target.value)}
            >
              {product.colors.map((color) => (
                <option key={color} value={color}>{color}</option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
