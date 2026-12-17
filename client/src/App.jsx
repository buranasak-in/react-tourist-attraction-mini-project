import { useState, useEffect, useCallback } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [searchText, setSearchText] = useState("");
  const [trips, setTrips] = useState([]);
  // เก็บข้อมูลรูปที่เปิดใน Lightbox: { photos, index, title } หรือ null เมื่อปิด
  const [lightbox, setLightbox] = useState(null);

  const fetchTrips = async (keywords) => {
    try {
      const response = await axios.get(
        `http://localhost:4001/trips?keywords=${keywords}`,
      );
      setTrips(response.data.data);
    } catch (error) {
      console.error("Error fetching trips:", error);
    }
  };

  useEffect(() => {
    fetchTrips(searchText);
  }, [searchText]);

  const openLightbox = (photos, index, title) => {
    if (!photos || photos.length === 0) return;
    setLightbox({ photos, index, title });
  };

  const closeLightbox = useCallback(() => {
    setLightbox(null);
  }, []);

  const showPrev = useCallback((e) => {
    e?.stopPropagation();
    setLightbox((prev) => {
      if (!prev) return null;
      const nextIndex =
        (prev.index - 1 + prev.photos.length) % prev.photos.length;
      return { ...prev, index: nextIndex };
    });
  }, []);

  const showNext = useCallback((e) => {
    e?.stopPropagation();
    setLightbox((prev) => {
      if (!prev) return null;
      const nextIndex = (prev.index + 1) % prev.photos.length;
      return { ...prev, index: nextIndex };
    });
  }, []);

  // รองรับปุ่มลูกศรซ้าย/ขวา และปุ่ม Esc บนคีย์บอร์ด
  useEffect(() => {
    if (!lightbox) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightbox, closeLightbox, showPrev, showNext]);

  return (
    <div className="App">
      <header className="header">
        <h1 className="main-title">เที่ยวไหนดี</h1>
        <div className="search-container">
          <label htmlFor="search-input" className="search-label">
            ค้นหาที่เที่ยว
          </label>
          <input
            id="search-input"
            type="text"
            className="search-input"
            placeholder="หาที่เที่ยวแล้วไปกัน ..."
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
          />
        </div>
      </header>

      <main className="trip-list">
        {trips.map((trip) => (
          <article key={trip.eid} className="trip-card">
            {/* รูปภาพใหญ่ 1 รูป (index 0) */}
            <div
              className="trip-main-image"
              onClick={() => openLightbox(trip.photos, 0, trip.title)}
            >
              <img src={trip.photos[0]} alt={trip.title} />
            </div>

            <div className="trip-content">
              <h2 className="trip-title">
                <a href={trip.url} target="_blank" rel="noopener noreferrer">
                  {trip.title}
                </a>
              </h2>

              <p className="trip-description">
                {trip.description.length > 100
                  ? `${trip.description.slice(0, 100)} ...`
                  : trip.description}
              </p>

              <a
                href={trip.url}
                target="_blank"
                rel="noopener noreferrer"
                className="read-more-link"
              >
                อ่านต่อ
              </a>

              <div className="trip-tags">
                <span className="tag-label">หมวด </span>
                {trip.tags.map((tag, index) => (
                  <span key={index}>
                    {index === trip.tags.length - 1 && trip.tags.length > 1
                      ? "และ "
                      : ""}
                    <button
                      type="button"
                      className="tag-button"
                      onClick={() => setSearchText(tag)}
                    >
                      {tag}
                    </button>
                  </span>
                ))}
              </div>

              {/* รูปภาพประกอบเล็ก 3 รูป (index 1, 2, 3) */}
              <div className="trip-sub-images">
                {trip.photos.slice(1, 4).map((photo, index) => (
                  <img
                    key={index}
                    src={photo}
                    alt={`${trip.title} ${index + 1}`}
                    onClick={() =>
                      openLightbox(trip.photos, index + 1, trip.title)
                    }
                  />
                ))}
              </div>
            </div>
          </article>
        ))}
      </main>

      {/* Lightbox Modal ดูรูปขนาดใหญ่พร้อมลูกศรเลื่อนซ้าย-ขวา */}
      {lightbox && (
        <div className="lightbox-backdrop" onClick={closeLightbox}>
          <button
            type="button"
            className="lightbox-close"
            onClick={closeLightbox}
            aria-label="ปิดหน้าต่างรูปภาพ"
          >
            &times;{/* HTML entity */}
          </button>

          {lightbox.photos.length > 1 && (
            <button
              type="button"
              className="lightbox-nav lightbox-prev"
              onClick={showPrev}
              aria-label="รูปก่อนหน้า"
            >
              &#8249;{/* HTML entity */}
            </button>
          )}

          <div
            className="lightbox-content"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={lightbox.photos[lightbox.index]}
              alt={`${lightbox.title} - รูปที่ ${lightbox.index + 1}`}
              className="lightbox-image"
            />
            <div className="lightbox-caption">
              <span>{lightbox.title}</span>
              <span className="lightbox-counter">
                {lightbox.index + 1} / {lightbox.photos.length}
              </span>
            </div>
          </div>

          {lightbox.photos.length > 1 && (
            <button
              type="button"
              className="lightbox-nav lightbox-next"
              onClick={showNext}
              aria-label="รูปถัดไป"
            >
              &#8250;{/* HTML entity */}
            </button>
          )}
        </div>
      )}
    </div>
  );
}

export default App;
