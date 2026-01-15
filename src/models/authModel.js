// models/authModel.js

// Login Model
export const createLoginModel = (email, password) => {
  return {
    email,
    password,
  };
};

// Signup Model
export const createSignupModel = (name, email, password, confirmPassword, phone) => {
  return {
    name,
    email,
    password,
    password_confirmation: confirmPassword,
    phone: phone,
  };
};





