import "./Footer.css";
import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Brand */}
        <div className="footer-box">
          <h2 className="logo">Forever</h2>
          <p>
            Forever is your one-stop shop for trendy fashion, quality products
            and affordable prices.
          </p>
        </div>

        {/* Links */}
        <div className="footer-box">
          <h3>Quick Links</h3>
          <ul>
            <li>Home</li>
            <li>Shop</li>
            <li>About</li>
            <li>Contact</li>
          </ul>
        </div>

        {/* Help */}
        <div className="footer-box">
          <h3>Customer Care</h3>
          <ul>
            <li>Help Center</li>
            <li>Return Policy</li>
            <li>Shipping Info</li>
            <li>Privacy Policy</li>
          </ul>
        </div>

        {/* Social */}
        <div className="footer-box">
          <h3>Follow Us</h3>
          <div className="social-icons">
            <FaFacebookF />
            <FaInstagram />
            <FaTwitter />
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 Forever. All Rights Reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
