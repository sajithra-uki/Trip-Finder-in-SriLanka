import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./components/Home";
import Destination from "./components/Destination";
import Navbar from "./components/Navbar";
import "leaflet/dist/leaflet.css";

function App() {
  return (
    <Router>
      <Navbar />   
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/destination" element={<Destination />} />
      </Routes>
    </Router>
  );
}

export default App;
