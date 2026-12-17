import { useState, useEffect } from "react";
import { getTrips } from "./api/tripsApi";
import SearchBar from "./Components/SearchBar";
import TripCard from "./Components/TripCard";
import PhotoLightbox from "./Components/PhotoLightbox";
import "./App.css";

function App() {
  const [searchText, setSearchText] = useState("");
  const [trips, setTrips] = useState([]);
  
  const [lightbox, setLightbox] = useState(null);

  useEffect(() => {
    let isActive = true;

    async function loadTrips() {
      try {
        const data = await getTrips(searchText);
        if (isActive) {
          setTrips(data);
        }
      } catch (error) {
        if (isActive) {
          console.error("Error fetching trips:", error);
        }
      }
    }

    loadTrips();

    return () => {
      isActive = false;
    };
  }, [searchText]);

  const handleOpenLightbox = (photos, index, title) => {
    if (!photos || photos.length === 0) return;
    setLightbox({ photos, index, title });
  };

  const handleCloseLightbox = () => {
    setLightbox(null);
  };

  const handleChangeLightboxIndex = (nextIndex) => {
    setLightbox((prev) => (prev ? { ...prev, index: nextIndex } : null));
  };

  
  return (
    <div className="App">
      <header className="header">
        <h1 className="main-title">เที่ยวไหนดี</h1>
        <SearchBar value={searchText} onChange={setSearchText} />
      </header>

      <main className="trip-list">
        {trips.map((trip) => (
          <TripCard
            key={trip.eid}
            trip={trip}
            onSelectTag={setSearchText}
            onSelectPhoto={handleOpenLightbox}
          />
        ))}
      </main>

      <PhotoLightbox
        lightbox={lightbox}
        onClose={handleCloseLightbox}
        onChangeIndex={handleChangeLightboxIndex}
      />
    </div>
  );
}

export default App;
