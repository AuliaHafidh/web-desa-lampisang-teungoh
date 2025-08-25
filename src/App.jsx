import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { Home } from './pages/Home';
import './App.css';
import { Profil } from './pages/Profil';
import { Demografi } from './pages/DataPenduduk';
import { Galeri } from './pages/Galeri';
import { PetaDesa } from './pages/PetaDesa';
import { Pembangunan } from './pages/Pembangunan';
import AnggaranDesa from "./pages/AnggaranDesa";
import {StrukturOrganisasi} from './pages/StrukturDesa';
import GalleryKKN from './pages/GalleryKKN';




function App() {
  return (
    <Router>
      <div>
        <nav className="navbar">
          <div className="navbar-left">
            <h1 className="logo">Desa Lampisang Teungoh</h1>
          </div>
          <div className="burger" onClick={() => {
            document.querySelector('.menu')?.classList.toggle('active');
          }}>☰</div>
          <ul className="menu">


            <li><Link to="/profil">Profil</Link></li>
            <li><Link to="/demografi">Data Penduduk</Link></li>
            <li><Link to="/Struktur-organisasi">Struktur Desa</Link></li>
            
          </ul>
        </nav>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/profil" element={<Profil />} />
          <Route path="/demografi" element={<Demografi />} />
          <Route path="/galeri" element={<Galeri />} />
          <Route path="/peta" element={<PetaDesa />} />
          <Route path="/pembangunan" element={<Pembangunan />} />
          <Route path="/anggaran-desa" element={<AnggaranDesa />} />
          <Route path="/struktur-organisasi" element={<StrukturOrganisasi />} />
          <Route path="/gallerykkn" element={<GalleryKKN />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
