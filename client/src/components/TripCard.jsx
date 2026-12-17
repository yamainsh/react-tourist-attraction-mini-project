import { truncateDescription } from "../utils/textFormatter";
import CopyLinkButton from "./CopyLinkButton";
import TagList from "./TagList";

/**
 * Component แสดงการ์ดสถานที่ท่องเที่ยว 1 รายการ
 * ประกอบด้วย:
 * 1. รูปภาพหลักขนาดใหญ่ 1 รูป (จาก photos[0])
 * 2. ชื่อสถานที่ (คลิกเปิดหน้าเว็บใหม่จาก property `url`)
 * 3. คำอธิบายย่อไม่เกิน 100 ตัวอักษร
 * 4. ปุ่มลิงก์ "อ่านต่อ" (คลิกเปิดแท็บใหม่จาก property `url`)
 * 5. หมวดหมู่ (TagList)
 * 6. รูปภาพประกอบขนาดเล็ก 3 รูป (จาก photos[1..3]) และปุ่มคัดลอกลิงก์
 */
function TripCard({ trip, onTagClick }) {
  const { title, url, description, photos = [], tags = [] } = trip;
  const coverPhoto = photos[0]; // รูปภาพใหญ่ด้านซ้าย (สมาชิกตัวแรกของ photos)
  const galleryPhotos = photos.slice(1, 4); // รูปภาพประกอบเล็ก 3 รูป
  const shortDescription = truncateDescription(description, 100); // ตัดข้อความไม่เกิน 100 ตัวอักษร

  return (
    <article className="flex flex-col gap-6 md:flex-row md:items-start md:gap-8">
      {/* ส่วนที่ 1: รูปภาพหลักด้านซ้าย */}
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="block w-full shrink-0 overflow-hidden rounded-3xl bg-slate-100 md:h-[230px] md:w-[330px]"
      >
        {coverPhoto ? (
          <img
            src={coverPhoto}
            alt={title}
            className="h-56 w-full object-cover transition-transform duration-300 hover:scale-105 md:h-full"
            loading="lazy"
          />
        ) : (
          <div className="flex h-56 w-full items-center justify-center text-sm text-slate-400 md:h-full">
            ไม่มีรูปภาพ
          </div>
        )}
      </a>

      {/* ส่วนที่ 2: รายละเอียดด้านขวา (ชื่อ, คำอธิบาย, อ่านต่อ, หมวดหมู่, รูปเล็ก, ปุ่มคัดลอกลิงก์) */}
      <div className="flex min-w-0 flex-1 flex-col justify-between gap-2">
        <div className="space-y-1.5">
          {/* ชื่อสถานที่ท่องเที่ยว (ลิงก์เปิดแท็บใหม่) */}
          <h2 className="text-xl font-semibold leading-snug text-slate-900">
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-sky-600 transition-colors"
            >
              {title}
            </a>
          </h2>

          {/* รายละเอียดที่ตัดให้ไม่เกิน 100 ตัวอักษร */}
          <p className="text-sm leading-relaxed text-slate-600">
            {shortDescription}
          </p>

          {/* ลิงก์ "อ่านต่อ" เปิดแท็บใหม่ */}
          <div>
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block text-sm font-medium text-sky-500 underline decoration-sky-400 underline-offset-2 hover:text-sky-600 transition-colors"
            >
              อ่านต่อ
            </a>
          </div>

          {/* หมวดหมู่ของสถานที่ท่องเที่ยว */}
          <TagList tags={tags} onTagClick={onTagClick} />
        </div>

        {/* แถวล่าง: รูปประกอบเล็ก 3 รูป และปุ่มคัดลอกลิงก์ */}
        <div className="mt-3 flex items-end justify-between gap-4">
          <div className="flex items-center gap-4">
            {galleryPhotos.map((photoUrl, index) => (
              <div
                key={`${trip.eid}-photo-${index}`}
                className="h-20 w-20 overflow-hidden rounded-xl bg-slate-100 sm:h-24 sm:w-24"
              >
                <img
                  src={photoUrl}
                  alt={`${title} ภาพประกอบ ${index + 1}`}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
            ))}
          </div>

          <CopyLinkButton url={url} />
        </div>
      </div>
    </article>
  );
}

export default TripCard;
