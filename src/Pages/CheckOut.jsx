import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import NavBar from "../Components/NavBar";
import Footer from "../Components/Footer";
import "./CheckOut.css";

function CheckOut() {
  const { cart, clearCart } = useContext(CartContext); // Cart access
  const [address, setAddress] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const navigate = useNavigate();

  const totalPrice = cart.reduce(
    (total, item) => total + Number(item.price),
    0
  );

  const handleOrder = () => {
    if (!address.trim()) {
      setError("Please enter your shipping address");
      return;
    }

    setError("");
    setSuccessMsg(
      `Order placed successfully! ✅ Total: $${totalPrice.toFixed(2)}`
    );

    // ✅ Important: first show success message
    // ✅ Then clear cart and navigate AFTER delay
    setTimeout(() => {
      
      navigate("/");    // Navigate Home
      clearCart();      // Cart clear
    }, 2000); // 2 sec delay to show message
  };

  return (
    <>
      <NavBar />

      <div className="checkout-page">
        <h2 className="checkout-title">Checkout</h2>

        {cart.length === 0 && !successMsg ? (
          <p className="empty-cart">Your cart is empty</p>
        ) : (
          <div className="checkout-container">
            {/* LEFT SIDE */}
            <div className="checkout-left">
              <h3>Shipping Address</h3>
              <input
                type="text"
                placeholder="Enter your address"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className={error ? "input-error" : ""}
              />
              {error && <span className="error-msg">{error}</span>}

              {successMsg && (
                <div
                  style={{
                    marginTop: "10px",
                    padding: "12px 20px",
                    backgroundColor: "#d4edda",
                    color: "#155724",
                    border: "2px solid #c3e6cb",
                    borderRadius: "8px",
                    fontWeight: "600",
                    boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
                    textAlign: "center",
                    animation: "fadeIn 0.5s ease-in-out",
                  }}
                >
                  {successMsg}
                </div>
              )}

              <h3>Payment Method</h3>
              <div className="payment-options">
                <label>
                  <input
                    type="radio"
                    name="payment"
                    value="card"
                    checked={paymentMethod === "card"}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  />
                  Credit/Debit Card
                </label>

                <label>
                  <input
                    type="radio"
                    name="payment"
                    value="cod"
                    checked={paymentMethod === "cod"}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  />
                  Cash on Delivery
                </label>
              </div>

              <button
                className="place-order-btn"
                onClick={handleOrder}
                disabled={!cart.length}
              >
                Place Order
              </button>
            </div>

            {/* RIGHT SIDE */}
            <div className="checkout-right">
              <h3>Order Summary</h3>

              {cart.map((item, index) => (
                <div className="checkout-item" key={index}>
                  <img src={item.img} alt={item.name} />
                  <div className="checkout-item-details">
                    <p>{item.name}</p>
                    <p>${item.price}</p>
                  </div>
                </div>
              ))}

              <div className="checkout-total">
                <p>Total:</p>
                <p>${totalPrice.toFixed(2)}</p>
              </div>
            </div>
          </div>
        )}
      </div>

      <Footer />

      {/* Fade-in animation */}
      <style>
        {`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(-10px); }
            to { opacity: 1; transform: translateY(0); }
          }
        `}
      </style>
    </>
  );
}

export default CheckOut;


