// App.jsx
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import SocialBar from "./components/SocialBar";
import Footer from "./components/Footer";

import Inicio from "./pages/Inicio";
import Galeria from "./pages/Galeria";
import Cartilla from "./pages/Cartilla";
import Eventos from "./pages/Evento";
import Contacto from "./pages/Contacto";

import "./App.css";

export default function App() {
  return (
    <Router>
      <div className="layout">

        <Navbar />

        <div className="main-content">

          <Sidebar />

          <div className="page-container">
            <Routes>
              <Route path="/" element={<Inicio />} />
              <Route path="/galeria" element={<Galeria />} />
              <Route path="/cartilla" element={<Cartilla />} />
              <Route path="/eventos" element={<Eventos />} />
              <Route path="/contacto" element={<Contacto />} />
            </Routes>
          </div>

          <SocialBar />
        </div>

        <Footer />
      </div>
    </Router>
  );
}
