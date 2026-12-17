import { useState } from "react";

/**
 * Component ปุ่มคัดลอกลิงก์ (มุมขวาล่างของการ์ด)
 * - กดเพื่อคัดลอก URL ของสถานที่ท่องเที่ยวลง Clipboard
 * - แสดง Tooltip "คัดลอกลิงก์แล้ว" และเปลี่ยนไอคอนเป็นเครื่องหมายถูกชั่วคราว 1.8 วินาที
 */
function CopyLinkButton({ url }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="relative flex items-center">
      {/* ข้อความแจ้งเตือนเมื่อคัดลอกสำเร็จ */}
      {copied && (
        <span className="absolute -top-9 right-0 whitespace-nowrap rounded-md bg-slate-800 px-2.5 py-1 text-xs text-white shadow">
          คัดลอกลิงก์แล้ว
        </span>
      )}
      <button
        type="button"
        onClick={handleCopy}
        title="คัดลอกลิงก์"
        aria-label="คัดลอกลิงก์สถานที่ท่องเที่ยว"
        className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-sky-400 text-sky-500 hover:bg-sky-50 active:scale-95 transition-all"
      >
        {copied ? (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-5 w-5"
          >
            <polyline points="20 6 9 17 4 12" />
          </svg>
        ) : (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-5 w-5"
          >
            <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
            <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
          </svg>
        )}
      </button>
    </div>
  );
}

export default CopyLinkButton;
