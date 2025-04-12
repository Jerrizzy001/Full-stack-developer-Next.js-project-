import { getToken } from "@/lib/authenticate";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

// Helper to make authenticated requests
async function makeRequest(method, path) {
  const res = await fetch(`${API_URL}${path}`, {
    method: method,
    headers: {
      "Content-Type": "application/json",
      Authorization: `JWT ${getToken()}`,
    },
  });

  if (res.status === 200) {
    return await res.json();
  } else {
    return [];
  }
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
