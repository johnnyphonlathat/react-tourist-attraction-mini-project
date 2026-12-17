import TripCard from "./TripCard";

function TripList({ trips, isLoading, error }) {
  return (
    <section
      className="grid gap-8"
      aria-label="ผลการค้นหาสถานที่ท่องเที่ยว"
    >
      {isLoading && (
        <p className="my-6 text-center text-slate-500" role="status">
          กำลังโหลดข้อมูล...
        </p>
      )}

      {!isLoading && error && (
        <p className="my-6 text-center text-red-700" role="alert">
          {error}
        </p>
      )}

      {!isLoading && !error && trips.length === 0 && (
        <p className="my-6 text-center text-slate-500">
          ไม่พบสถานที่ท่องเที่ยวที่ตรงกับคำค้น
        </p>
      )}

      {!error &&
        trips.map((trip) => <TripCard key={trip.eid || trip.url} trip={trip} />)}
    </section>
  );
}

export default TripList;
