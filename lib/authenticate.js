import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
} from "firebase/auth";
import { auth, firebaseConfigured } from "@/lib/firebase";

function requireAuth() {
  if (!firebaseConfigured || !auth) {
    throw new Error(
      "Sign-in isn't set up yet: the app is missing its Firebase settings (NEXT_PUBLIC_FIREBASE_*)."
    );
  }
  return auth;
}

// Turn Firebase error codes into messages a person can act on
function friendlyError(err) {
  switch (err && err.code) {
    case "auth/invalid-credential":
    case "auth/wrong-password":
    case "auth/user-not-found":
      return "That email and password don't match an account.";
    case "auth/invalid-email":
      return "Please enter a valid email address.";
    case "auth/email-already-in-use":
      return "An account with that email already exists.";
    case "auth/weak-password":
      return "Please choose a password with at least 6 characters.";
    case "auth/too-many-requests":
      return "Too many attempts. Please wait a moment and try again.";
    case "auth/network-request-failed":
      return "Can't reach the sign-in service. Please check your connection and try again.";
    case "auth/operation-not-allowed":
      return "Email and password sign-in isn't turned on for this Firebase project.";
    default:
      return (err && err.message) || "Something went wrong. Please try again.";
  }
}

// Resolves once Firebase has restored any saved session (it does this asynchronously on page load)
let authReadyPromise = null;
export function waitForAuth() {
  if (typeof window === "undefined" || !firebaseConfigured || !auth) return Promise.resolve(null);
  if (!authReadyPromise) {
    authReadyPromise = new Promise((resolve) => {
      const unsub = onAuthStateChanged(auth, (user) => {
        unsub();
        resolve(user);
      });
    });
  }
  return authReadyPromise;
}

// Subscribe to sign-in / sign-out changes. Returns an unsubscribe function.
export function onUserChange(callback) {
  if (typeof window === "undefined" || !firebaseConfigured || !auth) {
    callback(null);
    return () => {};
  }
  return onAuthStateChanged(auth, callback);
}

// Current signed-in user in the shape the rest of the app expects ({ userName, uid }), or null
export const readToken = () => {
  const user = auth && auth.currentUser;
  return user ? { userName: user.email, uid: user.uid } : null;
};

export const isAuthenticated = () => readToken() !== null;

// Sign out
export const removeToken = async () => {
  if (auth) await signOut(auth);
};

// Sign in with email and password
export const authenticateUser = async (email, password) => {
  try {
    await signInWithEmailAndPassword(requireAuth(), email.trim(), password);
    return true;
  } catch (err) {
    throw new Error(friendlyError(err));
  }
};

// Create a new account. The user is signed out afterwards so they log in on the next page,
// matching how the app worked before.
export const registerUser = async (email, password, password2) => {
  if (password !== password2) {
    throw new Error("Passwords do not match");
  }
  try {
    const a = requireAuth();
    await createUserWithEmailAndPassword(a, email.trim(), password);
    await signOut(a);
    return true;
  } catch (err) {
    throw new Error(friendlyError(err));
  }
};
