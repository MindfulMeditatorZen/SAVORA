const API_URL = import.meta.env.VITE_API_URL || "";

export const getRestaurants = async (query, location) => {
  const params = new URLSearchParams({
    query,
    near: location
  });

  let response;

  try {
    response = await fetch(`${API_URL}/api/restaurants?${params}`);
  } catch {
    throw new Error(
      "Unable to reach the restaurant server. Make sure both the frontend and server are running."
    );
  }

  if (!response.ok) {
    let message = "Failed to fetch restaurants";

    try {
      const body = await response.json();
      message = body.message || message;
    } catch {
      // Keep the default message when the server does not return JSON.
    }

    throw new Error(message);
  }

  return response.json();
};