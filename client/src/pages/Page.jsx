import { useEffect, useState } from "react";
import SearchBar from "../components/SearchBar";
import TripList from "../components/TripList";
import { searchTrips } from "../services/trips";

function Page() {
  const [query, setQuery] = useState("");
  const [trips, setTrips] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isLatestRequest = true;

    async function loadTrips() {
      setIsLoading(true);
      setError("");

      try {
        // คำค้นว่างจะให้ Server ส่งรายการสถานที่ท่องเที่ยวทั้งหมดกลับมา
        const results = await searchTrips(query);
        if (isLatestRequest) {
          setTrips(results);
        }
      } catch {
        if (isLatestRequest) {
          setError("ไม่สามารถโหลดข้อมูลได้ กรุณาลองใหม่อีกครั้ง");
        }
      } finally {
        if (isLatestRequest) {
          setIsLoading(false);
        }
      }
    }

    loadTrips();

    return () => {
      // ไม่ให้ผลตอบกลับจากคำค้นเก่ามาทับผลลัพธ์ล่าสุด
      isLatestRequest = false;
    };
  }, [query]);

  return (
    <main className="mx-auto min-h-screen w-[calc(100%-2rem)] max-w-[920px] py-8 sm:w-[calc(100%-2.5rem)] sm:py-12">
      <SearchBar value={query} onChange={setQuery} />
      <TripList trips={trips} isLoading={isLoading} error={error} />
    </main>
  );
}

export default Page;
