// This is the URL of your backend server (from server.js)
const API_URL = "http://localhost:5000";

/**
 * Sends a signup request to the backend
 */
export const signupUser = async (userData: any) => {
  const res = await fetch(`${API_URL}/api/auth/signup`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(userData),
  });

  // If the server sends an error (like "User already exists")
  if (!res.ok) {
    const errorData = await res.json();
    throw new Error(errorData.message || 'Failed to sign up');
  }

  return await res.json(); // Returns { token, user }
};

/**
 * Sends a login request to the backend
 */
export const loginUser = async (userData: any) => {
  const res = await fetch(`${API_URL}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(userData),
  });

  // If the server sends an error (like "Invalid email or password")
  if (!res.ok) {
    const errorData = await res.json();
    throw new Error(errorData.message || 'Failed to log in');
  }

  return await res.json(); // Returns { token, user }
};

