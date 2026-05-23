import CheckoutForm from '../components/CheckoutForm';
import CartSidebar from '../components/CartSidebar';
import './Checkout.css';

function Checkout() {
  return (
    <main className="checkout-page container" id="checkout-page">
      <div className="checkout-layout">
        <div className="checkout-left">
          <CheckoutForm />
        </div>
        <div className="checkout-right">
          <CartSidebar />
        </div>
      </div>
    </main>
  );
}

export default Checkout;
