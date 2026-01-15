import { useState } from "react";
import "./Subscribe.css";

function Subscribe() {
  const [email, setEmail] = useState("");
  const [showPopup, setShowPopup] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (email !== "") {
      setShowPopup(true);
      setEmail("");

      // Popup 3 seconds baad hide ho jaye
      setTimeout(() => {
        setShowPopup(false);
      }, 3000);
    }
  };

  return (
   <div className="main-div">
    <div className="subscribe-container">
      <h1>Subscribe Now & Get 20% off!</h1>
      <p>
         New arrivals aur special offers sab se pehle hasil karein!
      </p>

      <form onSubmit={handleSubmit}>
        <label>Enter Your Email</label>
        <input
          type="email"
          placeholder="Enter Your Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <button type="submit">Subscribe</button>
      </form>

      {/* Popup */}
      {showPopup && (
        <div className="success-popup">
          <h2>✅ Successfully Subscribed!</h2>
          <p>Thank you for subscribing 🎉</p>
        </div>
      )}
    </div>
    </div>
  );
}

export default Subscribe;

