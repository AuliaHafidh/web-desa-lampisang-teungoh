import React, { useState } from "react";
import "../style/GalleryKKN.css";
import { Link } from 'react-router-dom';
import { Download, X } from "lucide-react";

const photos = [
  {
    id: 1,
    category: "sosial",
    src: "/images/tolak-bala.jpg",
  },
  {
    id: 2,
    category: "dokumentasi",
    src: "/images/member-bola.jpg",
  },
  {
    id: 3,
    category: "dokumentasi",
    src: "/images/meunasah.jpg",
  },
  {
    id: 4,
    category: "sosial",
    src: "/kkn/kkn1.jpg",
  },
  {
    id: 5,
    category: "sosial",
    src: "/kkn/kkn2.jpg",
  },
  {
    id: 6,
    category: "sosial",
    src: "/kkn/kkn3.jpg"
  },
  {
    id: 7,
    category: "dokumentasi",
    src: "/kkn/kkn4.jpg"
  },
  {
    id: 8,
    category: "edukasi",
    src: "/kkn/kkn5.jpg"
  },
  {
    id: 9,
    category: "edukasi",
    src: "/kkn/kkn6.jpg"
  },
  {
    id: 10,
    category: "edukasi",
    src: "/kkn/kkn7.jpg"
  },
  {
    id: 11,
    category: "sosial",
    src: "/kkn/makan-mie.jpg"
  },
  {
    id: 12,
    category: "sosial",
    src: "/kkn/perpisahan.jpg"
  },
  {
    id: 13,
    category: "sosial",
    src: "/kkn/penarikan.jpg"
  }
];

export default function GalleryKKN() {
  const [darkMode, setDarkMode] = useState(false);
  const [filter, setFilter] = useState("all");
  const [lightboxImg, setLightboxImg] = useState(null);

  const filteredPhotos =
    filter === "all" ? photos : photos.filter((p) => p.category === filter);

  // fungsi download gambar
  const handleDownload = (imgSrc) => {
    const link = document.createElement("a");
    link.href = imgSrc;
    link.download = imgSrc.substring(imgSrc.lastIndexOf("/") + 1);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className={darkMode ? "app dark-mode" : "app"}>
      <header>
        <h1>Kegiatan KKN - Desa Lampisang Teungoh</h1>
        <p>REG 05 | Universitas Serambi Mekkah | 2025</p>
        <button onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? "☀️ Mode Terang" : "🌙 Mode Gelap"}
        </button>
      </header>

      {/* Filter Buttons */}
      <section className="filter-buttons">
        {["all", "sosial", "edukasi", "dokumentasi"].map((cat) => (
          <button
            key={cat}
            className={`filter-btn ${filter === cat ? "active" : ""}`}
            onClick={() => setFilter(cat)}
          >
            {cat === "all"
              ? "Semua"
              : cat.charAt(0).toUpperCase() + cat.slice(1)}
          </button>
        ))}
      </section>

      {/* Gallery */}
      <main className="gallery">
        {filteredPhotos.map((photo) => (
          <div
            key={photo.id}
            className={`photo ${photo.category}`}
            onClick={() => setLightboxImg(photo.src)}
          >
            <img src={photo.src} alt={photo.title} />
            {/* <div className="caption">
              <h3>{photo.title}</h3>
              <p>{photo.date}</p>
            </div> */}
          </div>
        ))}
      </main>

      {/* Lightbox */}
      {lightboxImg && (
        <div className="lightbox">
          <img src={lightboxImg} alt="Zoom" />
          <button
            className="download-btn"
            onClick={() => handleDownload(lightboxImg)}
          >
            <Download size={20} />
          </button>
          <button
            className="close-btn"
            onClick={() => setLightboxImg(null)}
          >
            <X size={20} />
          </button>
        </div>
      )}
      
      <Link to="/" className="back-button kembali">
        ⬅ Kembali ke Beranda
      </Link>
    </div>
  );
}
