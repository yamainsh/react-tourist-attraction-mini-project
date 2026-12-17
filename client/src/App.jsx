import { useState } from "react";
import SearchBar from "./components/SearchBar";
import TripList from "./components/TripList";
import { useTrips } from "./hooks/useTrips";
import { appendKeyword } from "./utils/textFormatter";

function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const { trips, isLoading, error } = useTrips(searchQuery);

  function handleTagClick(tag) {
    setSearchQuery((previousQuery) => appendKeyword(previousQuery, tag));
  }

  return (
    <div className="min-h-screen bg-white px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <header className="mb-12 text-center">
          <h1 className="mb-6 text-4xl font-semibold tracking-tight text-sky-500 sm:text-5xl">
            เที่ยวไหนดี
          </h1>
          <SearchBar value={searchQuery} onChange={setSearchQuery} />
        </header>

        <main>
          <TripList
            trips={trips}
            isLoading={isLoading}
            error={error}
            onTagClick={handleTagClick}
          />
        </main>
      </div>
    </div>
  );
}

export default App;
