import { useEffect, useState } from "react";
import { fetchTrips } from "../services/tripService";

/**
 * Custom hook that fetches and manages tourist attraction search results.
 */
export function useTrips(keywords) {
  const [trips, setTrips] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadTrips() {
      setIsLoading(true);
      setError(null);

      try {
        const data = await fetchTrips(keywords, controller.signal);
        setTrips(data);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "เกิดข้อผิดพลาดในการเชื่อมต่อเซิร์ฟเวอร์");
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    loadTrips();

    return () => {
      controller.abort();
    };
  }, [keywords]);

  return { trips, isLoading, error };
}
