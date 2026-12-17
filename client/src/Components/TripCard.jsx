import { truncateText } from "../utils/textFormat";
import "../styles/TripCard.css";

function formatTagPrefix(index, total) {
  if (index === 0) return "หมวด ";
  if (index === total - 1 && total > 1) return "และ ";
  return "";
}

function TripCard({ trip, onSelectTag, onSelectPhoto }) {
  const mainPhoto = trip.photos?.[0];
  const subPhotos = trip.photos?.slice(1, 4) ?? [];
  const tags = trip.tags ?? [];

  return (
    <article className="trip-card">
      {mainPhoto && (
        <div
          className="trip-main-image"
          onClick={() => onSelectPhoto(trip.photos, 0, trip.title)}
        >
          <img src={mainPhoto} alt={trip.title} />
        </div>
      )}

      <div className="trip-content">
        <h2 className="trip-title">
          <a href={trip.url} target="_blank" rel="noopener noreferrer">
            {trip.title}
          </a>
        </h2>

        <p className="trip-description">{truncateText(trip.description, 100)}</p>

        <a
          href={trip.url}
          target="_blank"
          rel="noopener noreferrer"
          className="read-more-link"
        >
          อ่านต่อ
        </a>

        <div className="trip-tags">
          {tags.map((tag, index) => (
            <span key={`${trip.eid}-${tag}-${index}`}>
              {formatTagPrefix(index, tags.length)}
              <button
                type="button"
                className="tag-button"
                onClick={() => onSelectTag(tag)}
              >
                {tag}
              </button>
            </span>
          ))}
        </div>

        {subPhotos.length > 0 && (
          <div className="trip-sub-images">
            {subPhotos.map((photo, index) => (
              <img
                key={`${trip.eid}-sub-${index}`}
                src={photo}
                alt={`${trip.title} ${index + 1}`}
                onClick={() => onSelectPhoto(trip.photos, index + 1, trip.title)}
              />
            ))}
          </div>
        )}
      </div>
    </article>
  );
}

export default TripCard;