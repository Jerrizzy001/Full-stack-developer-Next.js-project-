import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth, connectAuthEmulator } from "firebase/auth";
import { getFirestore, connectFirestoreEmulator } from "firebase/firestore";

// Values come from Firebase console > Project settings > Your apps > Web app config.
// Next.js only exposes variables that start with NEXT_PUBLIC_ to the browser.
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

export const firebaseConfigured = Boolean(firebaseConfig.apiKey && firebaseConfig.projectId);

let app = null;
let auth = null;
let db = null;

// Firebase only runs in the browser here (pages are rendered statically)
if (typeof window !== "undefined" && firebaseConfigured) {
  app = getApps().length ? getApp() : initializeApp(firebaseConfig);
  auth = getAuth(app);
  db = getFirestore(app);

  // Local testing against the Firebase emulators (never set this in Vercel)
  if (process.env.NEXT_PUBLIC_FIREBASE_USE_EMULATORS === "true" && !window.__fbEmulatorsConnected) {
    connectAuthEmulator(auth, "http://127.0.0.1:9099", { disableWarnings: true });
    connectFirestoreEmulator(db, "127.0.0.1", 8085);
    window.__fbEmulatorsConnected = true;
  }
} else if (typeof window !== "undefined") {
  console.error(
    "Firebase is not configured. Add the NEXT_PUBLIC_FIREBASE_* variables (see .env.example)."
  );
}

export { app, auth, db };
