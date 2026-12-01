const AUDIUS_API = "https://api.audius.co/v1";

// Search for music
export async function searchTracks(query) {
    if (!query.trim()) return [];
  
    const params = new URLSearchParams({
      query: query,
      limit: "20",
      sort_method: "popular",
    });
  
    const response = await fetch(
      `${AUDIUS_API}/tracks/search?${params.toString()}`
    );
  
    if (!response.ok) {
      throw new Error("Unable to search for music.");
    }
  
    const result = await response.json();
  
    return result.data || [];
  }

// Get the streaming URL for a selected track
export function getStreamUrl(trackId) {
  return `${AUDIUS_API}/tracks/${trackId}/stream`;
}
// Get trending music for the Home page
export async function getTrendingTracks() {
    const params = new URLSearchParams({
      time: "week",
      limit: "20",
    });
  
    const response = await fetch(
      `${AUDIUS_API}/tracks/trending?${params.toString()}`
    );
  
    if (!response.ok) {
      throw new Error("Unable to load trending music.");
    }
  
    const result = await response.json();
  
    return result.data || [];
  }