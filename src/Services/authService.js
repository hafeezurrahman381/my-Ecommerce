// Services/authService.js
import axios from "axios";

// Dummy API URLs (unused, just for show)
const LOGIN_API = "https://dummyapi.io/auth/login";
const SIGNUP_API = "https://dummyapi.io/auth/signup";

// ✅ Dummy credentials for testing
const dummyEmail = "test@domain.com";
const dummyPassword = "123456";

// Login service with validation
export const loginUser = async (loginData) => {
  await new Promise((res) => setTimeout(res, 500)); // dummy delay
  console.log("Login Data Sent:", loginData);

  if (loginData.email === dummyEmail && loginData.password === dummyPassword) {
    return { success: true, user: { name: "Dummy User", email: loginData.email } };
  } else {
    return { success: false }; // wrong credentials
  }
};

// Signup service
export const signupUser = async (signupData) => {
  await new Promise((res) => setTimeout(res, 500));
  console.log("Signup Data Sent:", signupData);

  // You can simulate duplicate email check if needed
  if (signupData.email === dummyEmail) {
    return { success: false }; // email already exists
  }

  return { success: true, user: { name: signupData.name, email: signupData.email } };
};




