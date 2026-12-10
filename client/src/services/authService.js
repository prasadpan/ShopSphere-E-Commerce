
import api from "./api";

// Register User
export const registerUser = (userData) => {
  return api.post("/auth/register", userData);
};

// Login User
export const loginUser = (credentials) => {
  return api.post("/auth/login", credentials);
};

// Get Logged-in User Profile
export const getMyProfile = () => {
  return api.get("/auth/me");
};
