import { useState } from "react";
import SearchBar from "./components/SearchBar";
import TripList from "./components/TripList";
import { useDebounce } from "./hooks/useDebounce";
import { useTrips } from "./hooks/useTrips";
import { appendKeyword } from "./utils/textFormatter";

/**
 * Component หลักของแอปพลิเคชัน "เที่ยวไหนดี"
 * ทำหน้าที่เชื่อม State ของคำค้นหา (`searchQuery`) ผ่าน `useDebounce` เข้ากับ `useTrips`
 * และส่งข้อมูลลงไปแสดงผลผ่าน `SearchBar` และ `TripList`
 */
function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const debouncedQuery = useDebounce(searchQuery, 250);

  const { trips, isInitialLoading, isFetching, error } =
    useTrips(debouncedQuery);

  function handleTagClick(tag) {
    setSearchQuery((previousQuery) => appendKeyword(previousQuery, tag));
  }
  return (
    <div className="min-h-screen bg-white px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        {/* ส่วนหัวเว็บไซต์และช่องค้นหา */}
        <header className="mb-12 text-center">
          <h1 className="mb-6 text-4xl font-semibold tracking-tight text-sky-500 sm:text-5xl">
            เที่ยวไหนดี
          </h1>
          <SearchBar value={searchQuery} onChange={setSearchQuery} />
        </header>

        {/* ส่วนแสดงผลลัพธ์รายการสถานที่ท่องเที่ยว */}
        <main>
          <TripList
            trips={trips}
            isInitialLoading={isInitialLoading}
            isFetching={isFetching}
            error={error}
            onTagClick={handleTagClick}
          />
        </main>
      </div>
    </div>
  );
}

export default App;
