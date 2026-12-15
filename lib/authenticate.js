import { jwtDecode } from 'jwt-decode';

const TOKEN_KEY = 'token';

// Base URL of the user API, e.g. https://your-api.vercel.app/api/user
export const API_URL = (process.env.NEXT_PUBLIC_API_URL || '').replace(/\/+$/, '');

function requireApiUrl() {
  if (!API_URL) {
    throw new Error(
      'The app is missing NEXT_PUBLIC_API_URL, so it does not know where the sign-in server is.'
    );
  }
  return API_URL;
}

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
  try {
    localStorage.removeItem(TOKEN_KEY);
  } catch (err) {
    // localStorage not available (e.g. during server rendering)
  }
};

// Decode the JWT token to extract user information.
// An expired or malformed token is removed and treated as "signed out".
export const readToken = () => {
  try {
    const token = getToken();
    if (!token) return null;
    const decoded = jwtDecode(token);
    if (decoded.exp && decoded.exp * 1000 <= Date.now()) {
      removeToken();
      return null;
    }
    return decoded;
  } catch (err) {
    console.error('Error decoding token:', err);
    removeToken();
    return null;
  }
};

// Check if the user is authenticated (has a token that has not expired)
export const isAuthenticated = () => {
  return readToken() !== null;
};

async function postJson(path, body) {
  let response;
  try {
    response = await fetch(`${requireApiUrl()}${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
  } catch (err) {
    if (err.message && err.message.includes('NEXT_PUBLIC_API_URL')) throw err;
    throw new Error("Can't reach the sign-in server. Please try again in a moment.");
  }

  let data = {};
  try {
    data = await response.json();
  } catch (err) {
    // Non-JSON response (e.g. a server crash page)
  }
  return { response, data };
}

// Authenticate the user with username and password
export const authenticateUser = async (userName, password) => {
  const { response, data } = await postJson('/login', { userName, password });

  if (!response.ok || !data.token) {
    throw new Error(data.message || `Sign-in failed (server returned ${response.status}).`);
  }

  setToken(data.token);
  return true;
};

// Register a new user
export const registerUser = async (userName, password, password2) => {
  const { response, data } = await postJson('/register', { userName, password, password2 });

  if (!response.ok) {
    throw new Error(data.message || `Registration failed (server returned ${response.status}).`);
  }

  return true;
};
