import './Footer.css';

function Footer() {
  return (
    <footer className="footer" id="site-footer">
      <div className="footer-cta">
        <div className="container footer-cta-inner">
          <div className="cta-left">
            <h2 className="cta-title">GET IN TOUCH<br />WITH LINOGE</h2>
            <p className="cta-text">Contact us and our managers will be happy<br />to answer all your questions.</p>
          </div>
          <div className="cta-right">
            <h2 className="cta-tagline">CREATE YOUR<br />OWN UNIQUE<br />LOOK</h2>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-grid">
          <div className="footer-col">
            <h3 className="footer-brand">LINOGE</h3>
            <a href="#" className="footer-link">Terms & Conditions</a>
            <a href="#" className="footer-link">Privacy Policy</a>
            <p className="footer-copyright">© 2025 Linoge. All rights reserved.</p>
          </div>
          <div className="footer-col">
            <h4 className="footer-col-title">NAVIGATION</h4>
            <a href="#" className="footer-link">MEN</a>
            <a href="#" className="footer-link">WOMEN</a>
            <a href="#" className="footer-link">LOOKBOOK</a>
            <a href="#" className="footer-link">ABOUT</a>
          </div>
          <div className="footer-col">
            <h4 className="footer-col-title">INFO</h4>
            <a href="#" className="footer-link">ACCOUNT</a>
            <a href="#" className="footer-link">HELP CENTER</a>
            <a href="#" className="footer-link">SHIPPING & PAYMENTS</a>
            <a href="#" className="footer-link">CONTACTS</a>
          </div>
          <div className="footer-col">
            <h4 className="footer-col-title">NEWSLETTER</h4>
            <div className="newsletter-input">
              <input type="email" placeholder="Email" id="newsletter-email" />
              <button className="newsletter-btn" id="newsletter-submit-btn">→</button>
            </div>
            <div className="footer-payment-icons">
              <span> Pay</span>
              <span>G Pay</span>
              <span>VISA</span>
              <span>MC</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
