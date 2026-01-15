import React, { useState } from "react";
import "./signup.css";
import { createSignupModel } from "../models/authModel";
import { signupUser } from "../Services/authService";
import { useNavigate } from "react-router-dom";
import NavBar from "../Components/NavBar";
import Footer from "../Components/Footer";

const Signup = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState(""); // ✅ status message
  const [messageType, setMessageType] = useState(""); // "success" or "error"
  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      setMessage("Password and Confirm Password do not match");
      setMessageType("error");
      return;
    }

    const signupData = createSignupModel(name, email, password, confirmPassword, phone);

    try {
      const res = await signupUser(signupData);
      console.log(res);
      setMessage("Signup Successful");
      setMessageType("success");

      setTimeout(() => navigate("/"), 1000); // redirect after 1s
    } catch (error) {
      console.log(error.response?.data);
      setMessage("Signup Failed");
      setMessageType("error");
    }
  };

  return (
    <div>
      <NavBar />
    
    <div className="signup-container">
      <div className="signup-box">
        <h2>Sign Up</h2>
        <form onSubmit={handleSignup}>
          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />
          <input
            type="tel"
            placeholder="Phone Number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
          />
          <button type="submit">SIGN UP</button>
        </form>

        {/* ✅ Styled message */}
        {message && (
          <p className={`signup-message ${messageType}`}>
            {message}
          </p>
        )}

        <p>
          Already have an account?{" "}
          <span onClick={() => navigate("/login")}>Login</span>
        </p>
      </div>
    </div>
    <Footer />
    </div>
  );
};

export default Signup;





