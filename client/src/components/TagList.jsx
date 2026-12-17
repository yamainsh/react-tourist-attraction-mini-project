import { Fragment } from "react";

/**
 * Component แสดงรายการหมวดหมู่ (tags) ของสถานที่ท่องเที่ยวแต่ละแห่ง
 * - แสดงคำว่า "หมวด" นำหน้า และเติมคำว่า "และ" ก่อนหมวดหมู่ตัวสุดท้าย
 * - เมื่อคลิกที่หมวดหมู่ จะส่งค่า tag กลับไปเพิ่มในช่องค้นหาผ่าน `onTagClick`
 */
function TagList({ tags = [], onTagClick }) {
  if (!tags.length) {
    return null;
  }

  return (
    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-slate-500">
      <span>หมวด</span>
      {tags.map((tag, index) => {
        const isLastTag = index === tags.length - 1;
        const showConjunction = tags.length > 1 && isLastTag;

        return (
          <Fragment key={`${tag}-${index}`}>
            {showConjunction && <span>และ</span>}
            <button
              type="button"
              onClick={() => onTagClick?.(tag)}
              className="underline decoration-slate-400 underline-offset-2 hover:text-sky-600 hover:decoration-sky-500 transition-colors cursor-pointer"
            >
              {tag}
            </button>
          </Fragment>
        );
      })}
    </div>
  );
}

export default TagList;
