import { useState } from 'react';
import { Link } from 'react-router-dom';
import useCartStore from '../store/cartStore';
import './CartSidebar.css';

function CartSidebar() {
  const items = useCartStore((state) => state.items);
  const removeItem = useCartStore((state) => state.removeItem);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const totalPrice = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const [promoCode, setPromoCode] = useState('');
  const [discount, setDiscount] = useState(0);

  const handleApplyPromo = () => {
    if (promoCode.toUpperCase() === 'LINOGE20') {
      setDiscount(totalPrice * 0.2);
    } else {
      setDiscount(0);
    }
  };

  return (
    <div className="cart-sidebar" id="cart-sidebar">
      <h2 className="cart-sidebar-title">Shopping Bag ({totalItems})</h2>
      {items.length === 0 ? (
        <div className="cart-empty" id="cart-empty">
          <p>Your bag is empty</p>
          <Link to="/" className="continue-shopping-link">Continue Shopping →</Link>
        </div>
      ) : (
        <>
          <div className="cart-items-list" id="cart-items-list">
            {items.map((item, idx) => (
              <div className="cart-item" key={`${item.id}-${item.size}-${item.color}`}>
                <div className="cart-item-image">
                  <img src={item.image} alt={item.name} />
                </div>
                <div className="cart-item-details">
                  <div className="cart-item-header">
                    <h4 className="cart-item-name">{item.name}</h4>
                    <span className="cart-item-price">${(item.price * item.quantity).toLocaleString()}.00</span>
                  </div>
                  <div className="cart-item-meta">
                    <span>Size: <strong>{item.size}</strong></span>
                    <span>Color: <strong>{item.color}</strong></span>
                  </div>
                  <div className="cart-item-actions">
                    <div className="quantity-control">
                      <span className="qty-label">Qty:</span>
                      <button className="qty-btn" onClick={() => updateQuantity(item.id, item.size, item.color, item.quantity - 1)} disabled={item.quantity <= 1}>−</button>
                      <span className="qty-value">{item.quantity}</span>
                      <button className="qty-btn" onClick={() => updateQuantity(item.id, item.size, item.color, item.quantity + 1)}>+</button>
                    </div>
                    <button className="remove-btn" onClick={() => removeItem(item.id, item.size, item.color)}>Remove</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="promo-section">
            <div className="promo-input-group">
              <input type="text" placeholder="Promocode" value={promoCode} onChange={(e) => setPromoCode(e.target.value)} className="promo-input" id="promo-input" />
              <button className="promo-btn" onClick={handleApplyPromo} id="apply-promo-btn">APPLY</button>
            </div>
          </div>
          <div className="cart-totals" id="cart-totals">
            <div className="total-row"><span>Shipping</span><span>Free</span></div>
            <div className="total-row"><span>Discount</span><span>{discount > 0 ? `-$${discount.toFixed(2)}` : '$0.00'}</span></div>
            <div className="total-row total-final"><span>Total:</span><span className="total-amount">${(totalPrice - discount).toLocaleString()}.00</span></div>
          </div>
        </>
      )}
    </div>
  );
}

export default CartSidebar;
