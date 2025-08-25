import { Link } from 'react-router-dom';
import "../style/StrukturDesa.css";

export const StrukturOrganisasi = () => {
  return (
    <section className="struktur-organisasi">
      <h2>Struktur Organisasi Pemerintahan Gampong Lampisang Teungoh</h2>

      {/* Gambar Struktur */}
      <div className="struktur-image">
        <img
          src="/images/strukturDesa.jpg"
          alt="Struktur Organisasi Desa Lampisang Teungoh"
        />
      </div>

      {/* Struktur dalam bentuk list */}
      <div className="struktur-list">
        <ul>
          <li>
            <strong>Keuchik:</strong> Jamaluddin Fairus
            <ul>
              <li><strong>Ka Tuha Peut:</strong> Sudirman</li>
              <li><strong>Operator:</strong> Putri Mulyani</li>
              <li><strong>Bendahara:</strong> Saibul Auzar</li>
              <li><strong>Sekretaris Desa:</strong> Bakri</li>
              <li><strong>Kaur Pembangunan:</strong> Irwansyah</li>
              <li><strong>Ka Pemerintahan:</strong> Saifullah
                
              </li>
              <li><strong>Ka Pelayanan:</strong> Amiruddin</li>
                <ul>
                  <li><strong>Kadus Blang:</strong> Junaidi</li>
                  <li><strong>Kadus Meunasah:</strong> Nasruddin</li>
                  <li><strong>Kadus Krueng:</strong> Tarmudi</li>
              </ul>
            </ul>
          </li>
          <li>
            <strong>Struktur PKK</strong>
            <ul>
              <li><strong>Ka PKK:</strong> Sabarina Wati</li>
              <li><strong>Sekretaris:</strong> Lindawati</li>
              <li><strong>Bendahara:</strong> Ermiyati</li>
            </ul>
          </li>
        </ul>
      </div>
       <Link to="/" className="back-button">
        ⬅ Kembali ke Beranda
      </Link>
    </section>
  );
};
