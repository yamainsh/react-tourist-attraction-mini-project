/**
 * Component ช่องค้นหาสถานที่ท่องเที่ยว
 * - ครอบด้วย <form> และใช้ event.preventDefault() เพื่อป้องกันการรีเฟรชหน้าเมื่อกด Enter
 * - รับค่า `value` และฟังก์ชัน `onChange` จาก App.jsx (Controlled Input)
 * - มีปุ่มกากบาท (ล้างคำค้นหา) แสดงอัตโนมัติเมื่อมีข้อความในช่องค้นหา
 */
function SearchBar({ value, onChange }) {
  function handleSubmit(event) {
    event.preventDefault();
  }

  return (
    <form onSubmit={handleSubmit} className="mx-auto w-full max-w-3xl">
      <label
        htmlFor="trip-search-input"
        className="mb-2 block text-left text-base font-normal text-slate-700"
      >
        ค้นหาที่เที่ยว
      </label>
      <div className="relative">
        {/* ช่องกรอกคำค้นหา จัดข้อความกึ่งกลางพร้อมเส้นขอบด้านล่าง */}
        <input
          id="trip-search-input"
          type="text"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="หาที่เที่ยวแล้วไปกัน ..."
          className="w-full border-b border-slate-300 bg-transparent px-8 py-2 text-center text-base text-slate-700 placeholder:text-slate-400 focus:border-sky-500 focus:outline-none transition-colors"
        />

        {/* ปุ่มล้างคำค้นหา แสดงเฉพาะตอนที่มีข้อความอยู่ */}
        {value && (
          <button
            type="button"
            onClick={() => onChange("")}
            aria-label="ล้างคำค้นหา"
            className="absolute right-1 top-1/2 -translate-y-1/2 rounded-full p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-colors"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="currentColor"
              className="h-4 w-4"
            >
              <path d="M6.28 5.22a.75.75 0 00-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 101.06 1.06L10 11.06l3.72 3.72a.75.75 0 101.06-1.06L11.06 10l3.72-3.72a.75.75 0 00-1.06-1.06L10 8.94 6.28 5.22z" />
            </svg>
          </button>
        )}
      </div>
    </form>
  );
}

export default SearchBar;
