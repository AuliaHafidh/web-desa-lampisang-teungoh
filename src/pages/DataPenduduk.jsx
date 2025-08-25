import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import '../style/DataPenduduk.css';
import { GenderChart } from '../components/GenderChart';
import { JobChart } from '../components/JobChart';

export const Demografi = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <section className="demografi-container">
      <h2 className="demografi-title">📊 Data Penduduk</h2>
      <p className="demografi-description">
        Desa Lampisang Teungoh memiliki struktur penduduk yang terdiri dari berbagai kelompok usia dan pekerjaan.
        Data Kependudukan digunakan sebagai dasar perencanaan pembangunan desa.
      </p>

      <ul className="demografi-list">
        <li>👨‍👩‍👧‍👦 Jumlah Penduduk: <strong>450 jiwa</strong></li>
        <li>🧑‍🌾 Mayoritas Pekerjaan: Petani, dan Peternak</li>
        <li>📊 Jenis Kelamin: 55,6% Laki-laki, 44,4% Perempuan</li>
      </ul>

      {/* Grafik dalam satu baris */}
      <div className="chart-row">
        <div className="chart-card">
          <GenderChart />
        </div>
        {/* <div className="chart-card">
          <JobChart />
        </div> */}
      </div>

      <Link to="/" className="back-button">⬅ Kembali ke Beranda</Link>
    </section>
  );
};
