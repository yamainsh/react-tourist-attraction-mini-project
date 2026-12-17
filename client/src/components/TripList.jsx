import TripCard from "./TripCard";

function TripList({ trips, isLoading, error, onTagClick }) {
  if (isLoading) {
    return (
      <div className="py-16 text-center text-slate-500">
        กำลังค้นหาสถานที่ท่องเที่ยว...
      </div>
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
    <section aria-label="รายการสถานที่ท่องเที่ยว" className="space-y-10">
      {trips.map((trip) => (
        <TripCard key={trip.eid} trip={trip} onTagClick={onTagClick} />
      ))}
    </section>
  );
}

export default TripList;
