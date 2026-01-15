import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import NavBar from "../Components/NavBar";
import Footer from "../Components/Footer";
import "./Cart.css";

function Cart() {
  const { cart, removeFromCart, totalPrice } = useContext(CartContext);
  const navigate = useNavigate();

  return (
    <>
      <NavBar />

      <div className="cart-page">
        <h2 className="cart-title">My Cart</h2>

        {cart.length === 0 ? (
          <p className="empty-cart">Cart is empty</p>
        ) : (
          <>
            {cart.map((item, index) => (
              <div className="cart-item" key={index}>
                <img src={item.img} alt={item.name || "product"} />

                <div className="cart-details">
                  <h4>{item.name}</h4>
                  <p>${item.price}</p>
                </div>

                <button
                  className="remove-btn"
                  onClick={() => removeFromCart(item.id)}
                >
                  Remove
                </button>
              </div>
            ))}

            <div className="cart-summary">
              <h3>Cart Summary</h3>
              <p>Total: <strong>${totalPrice.toFixed(2)}</strong></p>

              <button
                className="checkout-btn"
                onClick={() => navigate("/checkout")}
              >
                Proceed to Checkout
              </button>
            </div>
          </>
        )}
      </div>

      <Footer />
    </>
  );
}

export default Cart;





