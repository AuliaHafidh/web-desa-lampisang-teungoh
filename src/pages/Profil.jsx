import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import '../style/Profil.css';

export const Profil = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <section className="profil-container">
      <div className="card kegiatan-desa">
      <h2 className="profil-title">Profil Desa Lampisang Teungoh</h2>
      <p className="profil-description">
        Desa Lampisang Teungoh adalah salah satu gampong yang terletak di Kecamatan Seulimeum, Kabupaten Aceh Besar, Provinsi Aceh. Desa ini dikenal memiliki kekayaan alam yang melimpah serta budaya yang khas dan masih terjaga. Dengan bentang alam indah berupa perbukitan, persawahan, dan sumber air alami, Lampisang Teungoh menjadi salah satu desa yang potensial untuk dikembangkan.
        <br /><br />
        Selain kekayaan alam, masyarakat Desa Lampisang Teungoh juga memiliki keterampilan dalam menghasilkan berbagai produk lokal yang bernilai. Hasil pertanian seperti padi, sayur-mayur, dan buah-buahan menjadi penopang utama perekonomian warga.
        <br /><br />
        Dalam bidang sosial, masyarakat desa hidup rukun dan saling membantu, terutama dalam pembangunan fasilitas umum seperti jalan, balai desa, dan tempat ibadah.
      </p>
      </div>
      <Link to="/" className="back-button">
       ⬅ Kembali ke Beranda
      </Link>
    </section>
  );
};
