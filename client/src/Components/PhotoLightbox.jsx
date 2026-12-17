import { useEffect, useCallback } from "react";
import "../styles/PhotoLightbox.css";

function stepIndex(currentIndex, delta, total) {
  return (currentIndex + delta + total) % total;
}

function PhotoLightbox({ lightbox, onClose, onChangeIndex }) {
  const totalPhotos = lightbox?.photos?.length ?? 0;

  const handleStep = useCallback(
    (delta, event) => {
      event?.stopPropagation();
      if (!lightbox || totalPhotos <= 1) return;
      onChangeIndex(stepIndex(lightbox.index, delta, totalPhotos));
    },
    [lightbox, totalPhotos, onChangeIndex]
  );

  useEffect(() => {
    if (!lightbox) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowLeft") handleStep(-1);
      if (event.key === "ArrowRight") handleStep(1);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightbox, onClose, handleStep]);

  if (!lightbox || totalPhotos === 0) {
    return null;
  }

  const currentPhoto = lightbox.photos[lightbox.index];

  return (
    <div className="lightbox-backdrop" onClick={onClose}>
      <button
        type="button"
        className="lightbox-close"
        onClick={onClose}
        aria-label="ปิดหน้าต่างรูปภาพ"
      >
        &times;
      </button>

      {totalPhotos > 1 && (
        <button
          type="button"
          className="lightbox-nav lightbox-prev"
          onClick={(e) => handleStep(-1, e)}
          aria-label="รูปก่อนหน้า"
        >
          &#8249;
        </button>
      )}

      <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
        <img
          src={currentPhoto}
          alt={`${lightbox.title} - รูปที่ ${lightbox.index + 1}`}
          className="lightbox-image"
        />
        <div className="lightbox-caption">
          <span>{lightbox.title}</span>
          <span className="lightbox-counter">
            {lightbox.index + 1} / {totalPhotos}
          </span>
        </div>
      </div>

      {totalPhotos > 1 && (
        <button
          type="button"
          className="lightbox-nav lightbox-next"
          onClick={(e) => handleStep(1, e)}
          aria-label="รูปถัดไป"
        >
          &#8250;
        </button>
      )}
    </div>
  );
}

export default PhotoLightbox;