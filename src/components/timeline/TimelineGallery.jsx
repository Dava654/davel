// Gallery/carousel sederhana untuk banyak foto dalam satu momen timeline (FR-23).
export default function TimelineGallery({ photos = [] }) {
  if (photos.length === 0) return null;

  return (
    <div className="flex gap-2 overflow-x-auto pb-2">
      {photos.map((src) => (
        <img
          key={src}
          src={src}
          alt=""
          className="h-24 w-24 shrink-0 rounded-lg object-cover shadow-sm sm:h-32 sm:w-32"
        />
      ))}
    </div>
  );
}
