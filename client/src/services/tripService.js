const API_BASE_URL = "http://localhost:4001";

/**
 * Fetches tourist attractions from the server filtered by search keywords.
 * When keywords is empty, the server returns all available trips.
 */
export async function fetchTrips(keywords = "", signal) {
  const encodedKeywords = encodeURIComponent(keywords.trim());
  const response = await fetch(
    `${API_BASE_URL}/trips?keywords=${encodedKeywords}`,
    { signal }
  );

  if (!response.ok) {
    throw new Error(`ไม่สามารถดึงข้อมูลได้ (HTTP ${response.status})`);
  }

  const result = await response.json();
  return Array.isArray(result.data) ? result.data : [];
}
