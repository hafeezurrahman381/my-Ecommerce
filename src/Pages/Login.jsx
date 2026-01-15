import React, { useState } from "react";
import "./login.css";
import { createLoginModel } from "../models/authModel";
import { loginUser } from "../Services/authService";
import { useNavigate, useLocation } from "react-router-dom";
import NavBar from "../Components/NavBar";
import Footer from "../Components/Footer";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState(""); // ✅ status message
  const [messageType, setMessageType] = useState(""); // "success" or "error"
  const navigate = useNavigate();
  const location = useLocation(); // get state passed from previous page
  const redirectTo = location.state?.redirectTo || "/"; // default redirect

  const handleLogin = async (e) => {
    e.preventDefault();
    const loginData = createLoginModel(email, password);

    try {
      const res = await loginUser(loginData);
      console.log(res);

      if (res.success) {
        setMessage("Login Successful");
        setMessageType("success"); // green

        setTimeout(() => {
          navigate(redirectTo); // redirect to original page after login
        }, 1000);
      } else {
        // ❌ Wrong email or password
        setMessage("Email or Password is incorrect");
        setMessageType("error"); // red
      }
    } catch (error) {
      console.log(error.response?.data);
      setMessage("Email or Password is incorrect");
      setMessageType("error"); // red
    }
  };

  return (
    <div>
      <NavBar />

      <div className="login-container">
        <div className="login-box">
          <h2>Login</h2>
          <form onSubmit={handleLogin}>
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
            <button type="submit">LOGIN</button>
          </form>

          {/* ✅ Styled message */}
          {message && (
            <p className={`login-message ${messageType}`}>
              {message}
            </p>
          )}

          <p>
            Don't have an account?{" "}
            <span onClick={() => navigate("/signup", { state: { redirectTo } })}>
              Sign Up
            </span>
          </p>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Login;





