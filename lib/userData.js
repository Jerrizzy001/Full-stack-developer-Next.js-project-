import { supabase } from "@/lib/supabase";
import { getCurrentUserId } from "@/lib/authenticate";

// Each user has one row in public.user_data: { user_id, favourites text[], history text[] }
// Row level security lets a signed-in user see and change only their own row.
const LIMIT = 50;

async function readLists() {
  const userId = getCurrentUserId();
  if (!supabase || !userId) return null;
  const { data, error } = await supabase
    .from("user_data")
    .select("favourites, history")
    .eq("user_id", userId)
    .maybeSingle();
  if (error) throw error;
  return {
    userId,
    favourites: (data && data.favourites) || [],
    history: (data && data.history) || [],
  };
}

async function saveList(userId, field, list) {
  const { data, error } = await supabase
    .from("user_data")
    .upsert({ user_id: userId, [field]: list, updated_at: new Date().toISOString() }, { onConflict: "user_id" })
    .select(field)
    .single();
  if (error) throw error;
  return data[field] || [];
}

async function getList(field) {
  try {
    const lists = await readLists();
    return lists ? lists[field] : [];
  } catch (err) {
    console.error(`Failed to load ${field}:`, err);
    return [];
  }
}

async function addToList(field, value) {
  try {
    const lists = await readLists();
    if (!lists) return [];
    const list = lists[field];
    if (list.includes(value) || list.length >= LIMIT) return list;
    return await saveList(lists.userId, field, [...list, value]);
  } catch (err) {
    console.error(`Failed to update ${field}:`, err);
    return getList(field);
  }
}

async function removeFromList(field, value) {
  try {
    const lists = await readLists();
    if (!lists) return [];
    return await saveList(lists.userId, field, lists[field].filter((v) => v !== value));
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
