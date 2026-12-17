import { useEffect, useState } from "react";
import { fetchTrips } from "../services/tripService";

/**
 * Custom Hook สำหรับจัดการการดึงข้อมูลสถานที่ท่องเที่ยว
 * แยกสถานะการโหลดออกเป็น 2 แบบเพื่อป้องกันหน้าจอกระพริบ:
 * - `isInitialLoading`: กำลังโหลดครั้งแรก (ใช้แสดง Skeleton Loading)
 * - `isFetching`: กำลังอัปเดตผลลัพธ์ระหว่างพิมพ์ค้นหา (คงรายการเดิมไว้ไม่ให้กระพริบ)
 */
export function useTrips(keywords) {
  const [trips, setTrips] = useState([]); // เก็บรายการสถานที่ท่องเที่ยวที่ได้จาก Server
  const [hasLoadedOnce, setHasLoadedOnce] = useState(false); // ตรวจสอบว่าโหลดครั้งแรกเสร็จหรือยัง
  const [isFetching, setIsFetching] = useState(true); // สถานะกำลังเรียก API
  const [error, setError] = useState(null); // เก็บข้อความ error กรณีเชื่อมต่อไม่ได้

  useEffect(() => {
    // ใช้ AbortController เพื่อยกเลิก API request ก่อนหน้า หาก keywords เปลี่ยนเร็วๆ
    const controller = new AbortController();

    async function loadTrips() {
      setIsFetching(true);
      setError(null);

      try {
        const data = await fetchTrips(keywords, controller.signal);
        setTrips(data);
        setHasLoadedOnce(true);
      } catch (err) {
        // ไม่ต้องแสดง error หากเป็นกรณีที่เรายกเลิก request เอง (AbortError / CanceledError จาก Axios)
        const isCanceled =
          err.name === "AbortError" ||
          err.name === "CanceledError" ||
          err.code === "ERR_CANCELED";

        if (!isCanceled) {
          setError(err.message || "เกิดข้อผิดพลาดในการเชื่อมต่อเซิร์ฟเวอร์");
          setHasLoadedOnce(true);
        }
      } finally {
        // อัปเดตสถานะโหลดเสร็จเฉพาะ request ล่าสุดที่ยังไม่ถูกยกเลิก
        if (!controller.signal.aborted) {
          setIsFetching(false);
        }
      }
    }

    loadTrips();

    // Cleanup function: ยกเลิก request เก่าเมื่อ component unmount หรือ keywords เปลี่ยน
    return () => {
      controller.abort();
    };
  }, [keywords]);

  const isInitialLoading = isFetching && !hasLoadedOnce;

  return { trips, isInitialLoading, isFetching, error };
}
