import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import '../style/Pembangunan.css';

export const Pembangunan = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const data = [
    {
      kegiatan: 'Pembangunan Meunasah',
      status: 'Sedang Berlangsung',
      img: '/images/meunasah-new.jpg'
    },
    {
      kegiatan: 'Pembangunan Posyandu',
      status: 'Sedang Berlangsung',
      img: '/images/posyandu-new.jpg'
    },
    // {
    //   kegiatan: 'Pembangunan Sumur Bor',
    //   status: 'Perencanaan',
    //   img: '/images/sumur-bor.jpg'
    // },
  ];

  return (
    <section className="pembangunan-container">
      <h2 className="pembangunan-title">Data Pembangunan Desa</h2>

      <div className="gallery">
        {data.map((d, i) => (
          <div className="gallery-item" key={i}>
            <img src={d.img} alt={d.kegiatan} className="gallery-image" />
            <div className="gallery-text">
              <h3>{d.kegiatan}</h3>
              <span className={`status ${d.status.replace(/\s/g, '-').toLowerCase()}`}>
                {d.status}
              </span>
            </div>
          </div>
        ))}
      </div>

      <Link to="/" className="back-button">⬅ Kembali ke Beranda</Link>
    </section>
  );
};
