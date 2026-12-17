import TripCard from "./TripCard";
import TripCardSkeleton from "./TripCardSkeleton";

const SKELETON_COUNT = 3;

/**
 * Component แสดงรายการสถานที่ท่องเที่ยวทั้งหมด
 * - โหลดครั้งแรก (`isInitialLoading`): แสดง Skeleton Loading 3 การ์ด
 * - กำลังค้นหาใหม่ (`isFetching`): คงการ์ดเดิมไว้พร้อมลดความเข้มเล็กน้อย (opacity-60) เพื่อไม่ให้กระพริบ
 * - เกิดข้อผิดพลาด / ไม่พบข้อมูล: แสดงข้อความแจ้งเตือนที่เหมาะสม
 */
function TripList({ trips, isInitialLoading, isFetching, error, onTagClick }) {
  if (isInitialLoading) {
    return (
      <section aria-label="กำลังโหลดข้อมูลสถานที่ท่องเที่ยว" className="space-y-10">
        {Array.from({ length: SKELETON_COUNT }).map((_, index) => (
          <TripCardSkeleton key={index} />
        ))}
      </section>
    );
  }

  if (error) {
    return (
      <div className="mx-auto max-w-xl rounded-2xl border border-red-200 bg-red-50 px-6 py-5 text-center text-red-700">
        <p className="font-medium">ไม่สามารถโหลดข้อมูลได้</p>
        <p className="mt-1 text-sm text-red-600">
          {error} (กรุณาตรวจสอบว่าเปิดเซิร์ฟเวอร์ที่ http://localhost:4001 แล้ว)
        </p>
      </div>
    );
  }

  if (!trips.length) {
    return (
      <div className="py-16 text-center text-slate-500">
        ไม่พบสถานที่ท่องเที่ยวที่ตรงกับคำค้นหา
      </div>
    );
  }

  return (
    <section
      aria-label="รายการสถานที่ท่องเที่ยว"
      aria-busy={isFetching}
      className={`space-y-10 transition-opacity duration-200 ${
        isFetching ? "opacity-60" : "opacity-100"
      }`}
    >
      {trips.map((trip) => (
        <TripCard key={trip.eid} trip={trip} onTagClick={onTagClick} />
      ))}
    </section>
  );
}

export default TripList;
