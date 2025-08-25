import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import '../style/Galeri.css';

export const Galeri = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const galeriImages = [
    {
      src: '/images/sepak-bola.jpg',
      alt: 'Sepak Bola',
      deskripsi: ''
    },
    {
      src: '/images/member-bola.jpg',
      alt: 'Pemain Bola',
      deskripsi: ''
    },
    {
      src: '/images/member-posyandu.jpg',
      alt: ' Posyandu',
      deskripsi: ''
    },
    {
      src: '/images/tolak-bala.jpg',
      alt: 'Tolak Bala',
      deskripsi: ''
    },
    {
      src: '/images/ngaji-wanita.jpg',
      alt: 'Pengajian Wanita',
      deskripsi: ''
    },
  ];

  return (
    <section className="galeri-container">
      <h2 className="galeri-title">Galeri Desa</h2>
      <p className="galeri-description">
        Dokumentasi berbagai aktivitas masyarakat, potensi alam, dan pembangunan di Desa Lampisang Teungoh.
      </p>

      <div className="galeri-grid">
        {galeriImages.map((item, index) => (
          <div key={index} className="galeri-card" >
            <div className="image-wrapper">
              <img src={item.src} alt={item.alt} />
            </div>
          </div>
        ))}
      </div>

      <Link to="/" className="back-button">
       ⬅ Kembali ke Beranda
      </Link>
    </section>
  );
};
