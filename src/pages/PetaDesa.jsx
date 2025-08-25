import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import '../style/PetaDesa.css';

export const PetaDesa = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <section className="peta-container">
      <div className="card kegiatan-desa">
      <h2 className="peta-title">Lokasi Gampong Lampisang Teungoh</h2>

      <div className="peta-iframe-wrapper">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3977.3552092615637!2d95.5290802!3d5.3527529!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3040681223a10003%3A0x5c262791dd3fe8d6!2sLampisang%20Teungoh%2C%20Kec.%20Seulimeum%2C%20Kabupaten%20Aceh%20Besar%2C%20Aceh!5e0!3m2!1sid!2sid!4v1722600000000!5m2!1sid!2sid"
          width="100%"
          height="450"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Peta Lampisang Teungoh"
        ></iframe>
      </div>
      </div>

      <Link to="/" className="back-button">
       ⬅ Kembali ke Beranda
      </Link>
    </section>
  );
};
