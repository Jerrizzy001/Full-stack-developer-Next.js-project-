import { jwtDecode } from 'jwt-decode';

const TOKEN_KEY = 'token';

// Store the JWT token in local storage
export const setToken = (token) => {
  localStorage.setItem(TOKEN_KEY, token);
};

// Retrieve the JWT token from local storage
export const getToken = () => {
  try {
    return localStorage.getItem(TOKEN_KEY);
  } catch (err) {
    return null;
  }
};

// Remove the JWT token from local storage
export const removeToken = () => {
  localStorage.removeItem(TOKEN_KEY);
};

// Decode the JWT token to extract user information using jwt-decode
export const readToken = () => {
  try {
    const token = getToken();
    return token ? jwtDecode(token) : null;
  } catch (err) {
    console.error('Error decoding token:', err);
    return null;
  }
};

// Check if the user is authenticated
export const isAuthenticated = () => {
  const token = readToken();
  return token ? true : false;
};

// Authenticate the user with username and password
export const authenticateUser = async (userName, password) => {
  try {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userName, password }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Failed to authenticate');
    }

    setToken(data.token);
    return true;
  } catch (error) {
    console.error('Authentication error:', error.message);
    throw error;
  }
};

// Register a new user
export const registerUser = async (userName, password, password2) => {
  try {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userName, password, password2 }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Failed to register');
    }

    return true;
  } catch (error) {
    console.error('Registration error:', error.message);
    throw error;
  }
};
