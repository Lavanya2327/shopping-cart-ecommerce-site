import { useState } from 'react';
import { validateCheckout } from '../validation/checkoutSchema';
import useCartStore from '../store/cartStore';
import './CheckoutForm.css';

function CheckoutForm() {
  const clearCart = useCartStore((state) => state.clearCart);
  const items = useCartStore((state) => state.items);

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    country: '',
    city: '',
    address: '',
    zip: '',
  });

  const [errors, setErrors] = useState({});
  const [consent, setConsent] = useState(false);
  const [delivery, setDelivery] = useState('standard');
  const [payment, setPayment] = useState('credit');
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error on change
    if (errors[name]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const result = validateCheckout(formData);
    if (!result.success) {
      setErrors(result.errors);
      return;
    }

    if (!consent) {
      setErrors({ consent: 'You must agree to data processing' });
      return;
    }

    if (items.length === 0) {
      setErrors({ cart: 'Your cart is empty' });
      return;
    }

    // Success!
    setSubmitted(true);
    clearCart();
    setTimeout(() => setSubmitted(false), 5000);
  };

  if (submitted) {
    return (
      <div className="checkout-success animate-fade-in" id="checkout-success">
        <div className="success-icon">✓</div>
        <h2>Order Placed Successfully!</h2>
        <p>Thank you for your purchase, {formData.firstName}. You will receive a confirmation email at {formData.email}.</p>
      </div>
    );
  }

  return (
    <form className="checkout-form" id="checkout-form" onSubmit={handleSubmit} noValidate>
      <h1 className="checkout-title">CHECKOUT</h1>

      {/* Information Header */}
      <div className="section-header">
        <h2 className="section-title">Information</h2>
        <p className="section-link">Already have an account? <a href="#" className="login-link">Log in</a></p>
      </div>

      {/* Personal Information */}
      <div className="form-section">
        <h3 className="subsection-title">Personal Information</h3>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="firstName">First name</label>
            <input
              type="text"
              id="firstName"
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              className={errors.firstName ? 'input-error' : ''}
              placeholder="First name"
            />
            {errors.firstName && <span className="error-msg">{errors.firstName}</span>}
          </div>
          <div className="form-group">
            <label htmlFor="lastName">Last name</label>
            <input
              type="text"
              id="lastName"
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              className={errors.lastName ? 'input-error' : ''}
              placeholder="Last name"
            />
            {errors.lastName && <span className="error-msg">{errors.lastName}</span>}
          </div>
        </div>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="phone">Phone number</label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className={errors.phone ? 'input-error' : ''}
              placeholder="Phone number"
            />
            {errors.phone && <span className="error-msg">{errors.phone}</span>}
          </div>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={errors.email ? 'input-error' : ''}
              placeholder="Email"
            />
            {errors.email && <span className="error-msg">{errors.email}</span>}
          </div>
        </div>
      </div>

      {/* Shipping Information */}
      <div className="form-section">
        <h3 className="subsection-title">Shipping Information</h3>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="country">Country / Region</label>
            <input
              type="text"
              id="country"
              name="country"
              value={formData.country}
              onChange={handleChange}
              className={errors.country ? 'input-error' : ''}
              placeholder="Country / Region"
            />
            {errors.country && <span className="error-msg">{errors.country}</span>}
          </div>
          <div className="form-group">
            <label htmlFor="city">City</label>
            <input
              type="text"
              id="city"
              name="city"
              value={formData.city}
              onChange={handleChange}
              className={errors.city ? 'input-error' : ''}
              placeholder="City"
            />
            {errors.city && <span className="error-msg">{errors.city}</span>}
          </div>
        </div>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="address">Address</label>
            <input
              type="text"
              id="address"
              name="address"
              value={formData.address}
              onChange={handleChange}
              className={errors.address ? 'input-error' : ''}
              placeholder="Address"
            />
            {errors.address && <span className="error-msg">{errors.address}</span>}
          </div>
          <div className="form-group">
            <label htmlFor="zip">Zip / Postal code</label>
            <input
              type="text"
              id="zip"
              name="zip"
              value={formData.zip}
              onChange={handleChange}
              className={errors.zip ? 'input-error' : ''}
              placeholder="Zip / Postal code"
            />
            {errors.zip && <span className="error-msg">{errors.zip}</span>}
          </div>
        </div>

        <label className="checkbox-label" id="consent-checkbox">
          <input
            type="checkbox"
            checked={consent}
            onChange={(e) => {
              setConsent(e.target.checked);
              if (errors.consent) {
                setErrors((prev) => {
                  const copy = { ...prev };
                  delete copy.consent;
                  return copy;
                });
              }
            }}
          />
          <span className="checkmark"></span>
          I agree to data processing
          {errors.consent && <span className="error-msg checkbox-error">{errors.consent}</span>}
        </label>
      </div>

      {/* Delivery */}
      <div className="form-section">
        <h2 className="section-title">Delivery</h2>
        <label className={`radio-card ${delivery === 'standard' ? 'active' : ''}`} id="delivery-standard">
          <input
            type="radio"
            name="delivery"
            value="standard"
            checked={delivery === 'standard'}
            onChange={(e) => setDelivery(e.target.value)}
          />
          <span className="radio-dot"></span>
          <div className="radio-content">
            <strong>Standard Delivery</strong>
            <small>Delivery within 5-7 days</small>
          </div>
          <span className="radio-price">Free</span>
        </label>
        <label className={`radio-card ${delivery === 'express' ? 'active' : ''}`} id="delivery-express">
          <input
            type="radio"
            name="delivery"
            value="express"
            checked={delivery === 'express'}
            onChange={(e) => setDelivery(e.target.value)}
          />
          <span className="radio-dot"></span>
          <div className="radio-content">
            <strong>Express Shipping</strong>
            <small>Delivery within 1-3 days</small>
          </div>
          <span className="radio-price">$50.00</span>
        </label>
      </div>

      {/* Payment */}
      <div className="form-section">
        <h2 className="section-title">Payment</h2>
        <label className={`radio-card ${payment === 'credit' ? 'active' : ''}`} id="payment-credit">
          <input
            type="radio"
            name="payment"
            value="credit"
            checked={payment === 'credit'}
            onChange={(e) => setPayment(e.target.value)}
          />
          <span className="radio-dot"></span>
          <div className="radio-content">
            <strong>Credit card</strong>
          </div>
          <span className="payment-icons">
            <span className="pay-icon visa">VISA</span>
            <span className="pay-icon mc">MC</span>
          </span>
        </label>
        <label className={`radio-card ${payment === 'paypal' ? 'active' : ''}`} id="payment-paypal">
          <input
            type="radio"
            name="payment"
            value="paypal"
            checked={payment === 'paypal'}
            onChange={(e) => setPayment(e.target.value)}
          />
          <span className="radio-dot"></span>
          <div className="radio-content">
            <strong>PayPal</strong>
          </div>
          <span className="payment-icons">
            <span className="pay-icon paypal">PayPal</span>
          </span>
        </label>
        <label className={`radio-card ${payment === 'apple' ? 'active' : ''}`} id="payment-apple">
          <input
            type="radio"
            name="payment"
            value="apple"
            checked={payment === 'apple'}
            onChange={(e) => setPayment(e.target.value)}
          />
          <span className="radio-dot"></span>
          <div className="radio-content">
            <strong>Apple Pay</strong>
          </div>
          <span className="payment-icons">
            <span className="pay-icon apple"> Pay</span>
          </span>
        </label>
      </div>

      {errors.cart && (
        <div className="form-error-banner" id="cart-error">
          {errors.cart}
        </div>
      )}

      <label className="checkbox-label" id="data-consent">
        <input type="checkbox" defaultChecked />
        <span className="checkmark"></span>
        I agree to data processing
      </label>

      <button type="submit" className="submit-btn" id="place-order-btn">
        PAY AND PLACE ORDER
      </button>
    </form>
  );
}

export default CheckoutForm;
