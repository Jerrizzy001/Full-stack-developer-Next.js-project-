import { getToken, removeToken, API_URL } from "@/lib/authenticate";

// Helper to make authenticated requests
async function makeRequest(method, path) {
  if (!API_URL) return [];

  let res;
  try {
    res = await fetch(`${API_URL}${path}`, {
      method: method,
      headers: {
        "Content-Type": "application/json",
        Authorization: `JWT ${getToken()}`,
      },
    });
  } catch (err) {
    console.error("Request failed:", err);
    return [];
  }

  if (res.status === 200) {
    return await res.json();
  }

  if (res.status === 401) {
    // Token was rejected (expired, or signed with an old secret): sign the user out
    removeToken();
    if (typeof window !== "undefined" && window.location.pathname !== "/login") {
      window.location.assign("/login");
    }
  }

  return [];
}

// Favourites
export async function addToFavourites(id) {
  const updatedFavourites = await makeRequest("PUT", `/favourites/${id}`);
  return updatedFavourites; // Return the updated favourites list
}

export async function removeFromFavourites(id) {
  const updatedFavourites = await makeRequest("DELETE", `/favourites/${id}`);
  return updatedFavourites; // Return the updated favourites list
}

export async function getFavourites() {
  return await makeRequest("GET", `/favourites`);
}

// History
export async function addToHistory(id) {
  return await makeRequest("PUT", `/history/${id}`);
}

export async function removeFromHistory(id) {
  return await makeRequest("DELETE", `/history/${id}`);
}

export async function getHistory() {
  return await makeRequest("GET", `/history`);
}
