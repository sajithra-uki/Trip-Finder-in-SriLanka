import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

function Destination() {
  const { city } = useParams();
  const navigate = useNavigate();
  const [cityInfo, setCityInfo] = useState(null);
  const [acknowledgements, setAcknowledgements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingAck, setLoadingAck] = useState(true);
  const [error, setError] = useState(null);
  const [ackError, setAckError] = useState(null);

  const OPENTRIPMAP_API_KEY = "https://dev.opentripmap.org/product"; 

  
  useEffect(() => {
    fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/Colombo`)
      .then(res => res.json())
      .then(data => {
        if (data.extract) {
          setCityInfo(data);
        } else {
          setError("No information found for this city");
        }
      })
      .catch(() => setError("Failed to fetch city information"))
      .finally(() => setLoading(false));
  }, [city]);

  
  useEffect(() => {
    const fetchAcknowledgements = async () => {
      try {
        
        const geoRes = await fetch(
          `https://api.opentripmap.com/0.1/en/places/geoname?name=${city}&apikey=${OPENTRIPMAP_API_KEY}`
        );
        const geoData = await geoRes.json();
        if (!geoData.lat || !geoData.lon) {
          setAckError("No acknowledgement data found for this city");
          return;
        }

        
        const ackRes = await fetch(
          `https://api.opentripmap.com/0.1/en/places/radius?radius=10000&lon=${geoData.lon}&lat=${geoData.lat}&kinds=interesting_places&limit=5&apikey=${OPENTRIPMAP_API_KEY}`
        );
        const ackData = await ackRes.json();
        setAcknowledgements(ackData.features || []);
      } catch {
        setAckError("Failed to fetch acknowledgements");
      } finally {
        setLoadingAck(false);
      }
    };

    fetchAcknowledgements();
  }, [city]);

  return (
    <div style={styles.page}>
      <div style={styles.overlay}>
        <button style={styles.backBtn} onClick={() => navigate("/")}>
          ← Back to Home
        </button>

        <h2 style={styles.cityTitle}>{city}</h2>

        {loading && <p style={styles.text}>Loading city information...</p>}
        {error && <p style={styles.error}>{error}</p>}

        {cityInfo && (
          <div style={styles.card}>
            <h3>Strategic Itinerary Planning</h3>

            {cityInfo.thumbnail && (
              <img
                src={cityInfo.thumbnail.source}
                alt={cityInfo.title}
                style={styles.image}
              />
            )}

            <p style={styles.description}>Expand your journey</p>

            <a
              href={cityInfo.content_urls.desktop.page}
              target="_blank"
              rel="noopener noreferrer"
              style={styles.link}
            >
              Read more →
            </a>
          </div>
        )}

      
        <h2 style={styles.acknowledgementsTitle}>{city}</h2>

        {loading && <p style={styles.text}>Loading Acknowledgements information...</p>}
        {error && <p style={styles.error}>{error}</p>}

        {cityInfo && (
          <div style={styles.card}>
            <h3>Maximize your value</h3>

            {cityInfo.thumbnail && (
              <img
                src={cityInfo.thumbnail.source}
                alt={cityInfo.title}
                style={styles.image}
              />
            )}

            <p style={styles.description}>Your comfortable Acknowledgement</p>

            <a
              href={cityInfo.content_urls.desktop.page}
              target="_blank"
              rel="noopener noreferrer"
              style={styles.link}
            >
              Read more →
            </a>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    backgroundImage:
      "url('https://images.unsplash.com/photo-1588598198321-9735a74c1c1b')",
    backgroundSize: "cover",
    backgroundPosition: "center",
  },

  overlay: {
    minHeight: "100vh",
    backgroundColor: "rgba(0, 40, 20, 0.65)",
    padding: "30px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },

  backBtn: {
    alignSelf: "flex-start",
    backgroundColor: "#2e8b57",
    color: "#fff",
    border: "none",
    padding: "8px 14px",
    borderRadius: "6px",
    cursor: "pointer",
    marginBottom: "20px",
  },

  cityTitle: {
    color: "#eafff1",
    fontSize: "32px",
    marginBottom: "20px",
  },

  text: {
    color: "#fff",
  },

  error: {
    color: "red",
  },

  card: {
    maxWidth: "850px",
    backgroundColor: "rgba(255,255,255,0.95)",
    padding: "50px",
    borderRadius: "20px",
    boxShadow: "0 19px 30px rgba(0,0,0,0.3)",
  },

  image: {
    width: "100%",
    maxWidth: "450px",
    display: "block",
    margin: "15px auto",
    borderRadius: "10px",
  },

  description: {
    lineHeight: "1.7",
    marginTop: "10px",
    textAlign: "justify",
  },

  link: {
    display: "inline-block",
    marginTop: "15px",
    color: "#2e8b57",
    fontWeight: "bold",
    textDecoration: "none",
  },
};

export default Destination;
