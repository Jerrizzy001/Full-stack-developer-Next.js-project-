import { doc, getDoc, setDoc, arrayUnion, arrayRemove } from "firebase/firestore";
import { auth, db } from "@/lib/firebase";

// Each user has one Firestore document: users/{uid} = { favourites: [...], history: [...] }
// (same 50-item limit as the old API)
const LIMIT = 50;

function userRef() {
  const user = auth && auth.currentUser;
  if (!db || !user) return null;
  return doc(db, "users", user.uid);
}

async function readLists(ref) {
  const snap = await getDoc(ref);
  const data = snap.exists() ? snap.data() : {};
  return {
    favourites: Array.isArray(data.favourites) ? data.favourites : [],
    history: Array.isArray(data.history) ? data.history : [],
  };
}

async function getList(field) {
  const ref = userRef();
  if (!ref) return [];
  try {
    return (await readLists(ref))[field];
  } catch (err) {
    console.error(`Failed to load ${field}:`, err);
    return [];
  }
}

async function addToList(field, value) {
  const ref = userRef();
  if (!ref) return [];
  try {
    const lists = await readLists(ref);
    if (lists[field].includes(value) || lists[field].length >= LIMIT) return lists[field];
    await setDoc(ref, { [field]: arrayUnion(value) }, { merge: true });
    return [...lists[field], value];
  } catch (err) {
    console.error(`Failed to update ${field}:`, err);
    return getList(field);
  }
}

async function removeFromList(field, value) {
  const ref = userRef();
  if (!ref) return [];
  try {
    await setDoc(ref, { [field]: arrayRemove(value) }, { merge: true });
    return (await readLists(ref))[field];
  } catch (err) {
    console.error(`Failed to update ${field}:`, err);
    return getList(field);
  }
}

// Favourites
export const addToFavourites = (id) => addToList("favourites", String(id));
export const removeFromFavourites = (id) => removeFromList("favourites", String(id));
export const getFavourites = () => getList("favourites");

// History
export const addToHistory = (id) => addToList("history", String(id));
export const removeFromHistory = (id) => removeFromList("history", String(id));
export const getHistory = () => getList("history");
