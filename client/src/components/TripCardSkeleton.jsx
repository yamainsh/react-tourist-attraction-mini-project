/**
 * Component โครงร่างการ์ดจำลอง (Skeleton Loading)
 * แสดงระหว่างโหลดข้อมูลครั้งแรก เพื่อให้หน้าเว็บดูนุ่มนวลและเลย์เอาต์ไม่กระโดด
 */
function TripCardSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="flex animate-pulse flex-col gap-6 md:flex-row md:items-start md:gap-8"
    >
      {/* โครงร่างรูปภาพหลักด้านซ้าย */}
      <div className="h-56 w-full shrink-0 rounded-3xl bg-slate-200 md:h-[230px] md:w-[330px]" />

      {/* โครงร่างรายละเอียดด้านขวา */}
      <div className="flex min-w-0 flex-1 flex-col justify-between gap-3">
        <div className="space-y-2.5">
          {/* ชื่อเรื่อง */}
          <div className="h-6 w-3/4 rounded-md bg-slate-200" />
          {/* คำอธิบายย่อ */}
          <div className="h-4 w-full rounded bg-slate-200" />
          <div className="h-4 w-5/6 rounded bg-slate-200" />
          {/* ลิงก์อ่านต่อ */}
          <div className="h-4 w-16 rounded bg-slate-200" />
          {/* หมวดหมู่ */}
          <div className="flex gap-2 pt-1">
            <div className="h-3.5 w-12 rounded bg-slate-200" />
            <div className="h-3.5 w-14 rounded bg-slate-200" />
            <div className="h-3.5 w-16 rounded bg-slate-200" />
          </div>
        </div>

        {/* รูปประกอบเล็ก 3 รูป และปุ่มคัดลอกลิงก์ */}
        <div className="mt-3 flex items-end justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="h-20 w-20 rounded-xl bg-slate-200 sm:h-24 sm:w-24" />
            <div className="h-20 w-20 rounded-xl bg-slate-200 sm:h-24 sm:w-24" />
            <div className="h-20 w-20 rounded-xl bg-slate-200 sm:h-24 sm:w-24" />
          </div>
          <div className="h-11 w-11 rounded-full bg-slate-200" />
        </div>
      </div>
    </div>
  );
}

export default TripCardSkeleton;
