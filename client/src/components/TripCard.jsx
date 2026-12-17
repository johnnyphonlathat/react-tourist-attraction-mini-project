import LinkButton from "./ui/LinkButton";

const DESCRIPTION_LIMIT = 100;
const EXTRA_PHOTO_LIMIT = 3;

function TripCard({ trip }) {
  const photos = Array.isArray(trip.photos) ? trip.photos : [];
  const [mainPhoto, ...extraPhotos] = photos;
  const fullDescription = trip.description || "";
  const description =
    fullDescription.length > DESCRIPTION_LIMIT
      ? `${fullDescription.slice(0, DESCRIPTION_LIMIT - 3)}...`
      : fullDescription;

  return (
    <article className="grid items-start gap-4 md:grid-cols-[minmax(180px,250px)_minmax(0,1fr)] md:gap-7">
      <div className="aspect-[16/9] overflow-hidden rounded-2xl bg-slate-100 md:aspect-[1/0.88]">
        {mainPhoto && (
          <img
            src={mainPhoto}
            alt={trip.title}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        )}
      </div>

      <div className="min-w-0">
        <h2 className="mb-2 text-lg font-bold leading-relaxed sm:text-xl">
          <a
            href={trip.url}
            target="_blank"
            rel="noreferrer"
            className="text-slate-800 no-underline hover:text-sky-600 hover:underline focus-visible:text-sky-600 focus-visible:underline"
          >
            {trip.title}
          </a>
        </h2>
        <p className="m-0 leading-relaxed text-slate-500">{description}</p>

        {trip.url && (
          <LinkButton href={trip.url}>
            อ่านต่อ
          </LinkButton>
        )}

        {trip.tags?.length > 0 && (
          <ul
            className="my-3 flex flex-wrap gap-x-3 gap-y-1 p-0 text-xs text-slate-500"
            aria-label="หมวดหมู่"
          >
            {trip.tags.map((tag, index) => (
              <li
                key={`${tag}-${index}`}
                className="underline decoration-slate-300 underline-offset-2"
              >
                {tag}
              </li>
            ))}
          </ul>
        )}

        {extraPhotos.length > 0 && (
          <ul
            className="grid grid-cols-3 gap-3 p-0 sm:grid-cols-[repeat(3,minmax(0,96px))]"
            aria-label="รูปภาพเพิ่มเติม"
          >
            {extraPhotos.slice(0, EXTRA_PHOTO_LIMIT).map((photo, index) => (
              <li
                key={`${photo}-${index}`}
                className="aspect-square overflow-hidden rounded-xl bg-slate-100"
              >
                <img
                  src={photo}
                  alt={`${trip.title} รูปที่ ${index + 2}`}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}

export default TripCard;
