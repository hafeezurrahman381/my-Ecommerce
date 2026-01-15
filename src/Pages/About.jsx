import "./About.css";
import NavBar from "../Components/NavBar";
import Footer from "../Components/Footer";
function About() {
  return (
    <div>
        <NavBar  />
    <div className="about-page">
      
      {/* Hero Section */}
      <div className="about-hero">
        <h1>About Us</h1>
        <p>Pakistan ka trusted online shopping platform</p>
      </div>

      {/* Intro Section */}
      <div className="about-section">
        <h2>Who We Are</h2>
        <p>
          Hum aik leading e-commerce platform hain jahan aap ko 
          fashion, electronics, home appliances aur daily use ki 
          hazaron products best prices par milti hain.
        </p>
      </div>

      {/* Mission Section */}
      <div className="about-section light">
        <h2>Our Mission</h2>
        <p>
          Hamara mission hai customers ko fast delivery, 
          original products aur secure online shopping ka 
          best experience dena.
        </p>
      </div>

      {/* Why Choose Us */}
      <div className="about-section">
        <h2>Why Shop With Us?</h2>
        <ul>
          <li>✔ 100% Original Products</li>
          <li>✔ Cash on Delivery Available</li>
          <li>✔ Easy 7 Days Return Policy</li>
          <li>✔ Trusted Sellers Network</li>
        </ul>
      </div>

      {/* Trust Section */}
      <div className="about-section light">
        <h2>Trusted by Millions</h2>
        <p>
          Lakhon customers rozana hum par trust karte hain 
          aur apni shopping safe aur easy banate hain.
        </p>
      </div>
     
    </div>
     <div>
        <Footer />
      </div>
    </div>
  );
}

export default About;
