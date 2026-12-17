import axios from "axios";

// สร้าง Axios instance พร้อมกำหนด baseURL ของ Backend Server ไว้ที่เดียว (DRY & Loose Coupling)
const apiClient = axios.create({
  baseURL: "http://localhost:4001",
});

/**
 * ฟังก์ชันดึงข้อมูลสถานที่ท่องเที่ยวจาก Server ตามคำค้นหา (keywords) ด้วย Axios
 * - ถ้า keywords เป็นค่าว่าง Server จะส่งข้อมูลสถานที่ท่องเที่ยวทั้งหมดกลับมา
 * - รองรับ AbortSignal เพื่อยกเลิก request เก่าหากผู้ใช้พิมพ์ค้นหาใหม่ต่อเนื่อง
 */
export async function fetchTrips(keywords = "", signal) {
  const response = await apiClient.get("/trips", {
    params: {
      keywords: keywords.trim(),
    },
    signal,
  });

  // Axios แปลง JSON ให้อัตโนมัติ ข้อมูลจาก Server อยู่ใน response.data.data
  const trips = response.data?.data;
  return Array.isArray(trips) ? trips : [];
}
