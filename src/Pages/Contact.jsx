import "./Contact.css";
import NavBar from "../Components/NavBar";
import Footer from "../Components/Footer";
function Contact() {
  return (
    <div>
        <NavBar />
    
    <div className="contact-page">

      {/* Hero Section */}
      <div className="contact-hero">
        <h1>Contact Us</h1>
        <p>We’re here to help you</p>
      </div>

      {/* Main Content */}
      <div className="contact-container">

        {/* Left Info */}
        <div className="contact-info">
          <h2>Get in Touch</h2>
          <p>
            Agar aap ko kisi bhi product, order ya delivery ke hawalay se
            madad chahiye ho, hum se rabta karein.
          </p>

          <div className="info-box">
            <h4>📍 Address</h4>
            <p>Karachi, Pakistan</p>
          </div>

          <div className="info-box">
            <h4>📞 Phone</h4>
            <p>+92 300 1234567</p>
          </div>

          <div className="info-box">
            <h4>📧 Email</h4>
            <p>support@yourstore.com</p>
          </div>
        </div>

        {/* Right Form */}
        <div className="contact-form">
          <h2>Send Us a Message</h2>

          <form>
            <input type="text" placeholder="Your Name" />
            <input type="email" placeholder="Your Email" />
            <input type="text" placeholder="Subject" />
            <textarea placeholder="Your Message"></textarea>

            <button type="submit">Send Message</button>
          </form>
        </div>

      </div>
    </div>
    <Footer />
    </div>
  );
}

export default Contact;
