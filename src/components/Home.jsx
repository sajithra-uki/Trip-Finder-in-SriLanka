import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { MapContainer, TileLayer, Marker} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

import hattonImage from "../assets/horton8-min.jpg"; 
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

function Home() {
  const navigate = useNavigate();
  const [places, setPlaces] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("https://slcities.live/api/cities")
      .then(res => res.json())
      .then(data => setPlaces(data.slice(0, 10)))
      .catch(() => setError("Failed to fetch places"))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div style={styles.page}>
      <div style={styles.overlay}>
        <h2 style={styles.title}>Trip Place Finder – Sri Lanka</h2>

        {loading && <p style={styles.text}>Loading places...</p>}
        {error && <p style={styles.error}>{error}</p>}

        <div style={styles.mapBox}>
          <MapContainer
            center={[7.8731, 80.7718]}
            zoom={7}
            style={{ height: "350px", width: "100%" }}
          >
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution="© OpenStreetMap contributors"
            />
            {places.map(
              (place, idx) =>
                place.latitude &&
                place.longitude && (
                  <Marker key={idx} position={[place.latitude, place.longitude]}>
                  
                  </Marker>
                )
            )}
          </MapContainer>
        </div>

        <div style={styles.cardContainer}>
          {places.map((place, idx) => (
            <div key={idx} style={styles.card}>
              <h3>{place.name}</h3>
            
              <p><b>Province</b> {place.province}</p>
              <p><b>Welcome to SriLanka</b> {place.province}</p>
              
              <button
                style={styles.button}
                onClick={() => navigate("/destination", { state: { place } })}
              >
                See Details
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    backgroundImage: `url(${hattonImage})`, 
    backgroundSize: "cover",
    backgroundPosition: "center",
  },
  overlay: {
    minHeight: "100vh",
    backgroundColor: "rgba(0, 40, 20, 0.65)",
    padding: "30px",
  },
  title: { color: "#eafff1", textAlign: "center", marginBottom: "25px", fontSize: "32px" },
  text: { color: "#fff", textAlign: "center" },
  error: { color: "red", textAlign: "center" },
  mapBox: { marginBottom: "30px", borderRadius: "15px", overflow: "hidden", boxShadow: "0 12px 30px rgba(0,0,0,0.4)" },
  cardContainer: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "20px" },
  card: { backgroundColor: "rgba(255,255,255,0.92)", padding: "18px", borderRadius: "12px", textAlign: "center", boxShadow: "0 10px 25px rgba(0,0,0,0.25)" },
  button: { marginTop: "15px", padding: "10px 18px", border: "none", borderRadius: "6px", cursor: "pointer", backgroundColor: "#2e8b57", color: "#fff", fontWeight: "bold" },
};

export default Home;
