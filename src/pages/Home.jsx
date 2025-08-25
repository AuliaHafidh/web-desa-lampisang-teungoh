import { useEffect } from "react";
import Slider from "react-slick";
import "../style/Home.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { Link } from "react-router-dom";


export const Home = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const kegiatanData = [
    {
      type: "image",
      src: "/images/posyandu.jpg",
      desc: "Kegiatan posyandu balita diikuti oleh ibu-ibu dan anak-anak. Para kader posyandu melayani penimbangan, pencatatan, serta memberikan edukasi kesehatan kepada orang tua untuk memantau tumbuh kembang anak."
    },
    {
      type: "image",
      src: "/images/pengajian-laki.jpg",
      desc: "Beberapa tokoh masyarakat sedang melaksanakan pengajian dan doa bersama di dalam ruangan sederhana, menciptakan suasana kebersamaan serta mempererat hubungan spiritual dan sosial."
    },
    {
      type: "image",
      src: "/images/pengajian-wanita.jpg",
      desc: "Warga berkumpul di bawah pohon besar untuk mengikuti pengajian bersama, menciptakan suasana sejuk dan suasana di alam terbuka."
    },
    {
      type: "video",
      src: "/images/17an.mp4",
      desc: "Lomba permainan rakyat dalam rangka memperingati hari kemerdekaan."
    },
    {
      type: "image",
      src: "/images/gotong-royong.jpg",
      desc: "Warga bersama mahasiswa melakukan kegiatan gotong royong membersihkan lingkungan sekitar, mencabut rumput, dan merapikan jalan desa untuk menjaga kebersihan dan kenyamanan bersama."
    }
  ];

  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000
  };

  return (
    <div className="home-wrapper">
      <header className="header">
        <img src="/images/meunasah.jpg" alt="Desa Lampisang Teungoh" className="header-image" />
        <div className="header-overlay"></div> 
        <div className="header-content">
          <h1 className="welcome">Selamat Datang Di <span>Desa Lampisang Teungoh</span></h1>
          <p>Salah satu desa dengan beragam adat dan budaya di Kabupaten Aceh Besar.</p>
        </div>
      </header>

      <section className="menu-grid">
        <a href="/peta" className="menu-item">
          <div className="menu-icon">
            <img src="https://img.icons8.com/?size=100&id=tXg90mCMJpUq&format=png&color=000000" alt="Map" />
          </div>
          <p>Peta Desa</p>
        </a>
        <a href="/anggaran-desa" className="menu-item">
          <div className="menu-icon">
            <img src="https://img.icons8.com/color/96/000000/money-bag.png" alt="Anggaran" />
          </div>
          <p>Anggaran Desa</p>
        </a>
        <a href="/galeri" className="menu-item">
          <div className="menu-icon">
            <img src="https://img.icons8.com/color/96/000000/picture.png" alt="Galeri" />
          </div>
          <p>Album Galeri</p>
        </a>
        <a href="/pembangunan" className="menu-item">
          <div className="menu-icon">
            <img src="https://img.icons8.com/?size=100&id=inX6oX9dQzDs&format=png&color=000000" alt="Pembangunan" />
          </div>
          <p>Pembangunan</p>
        </a>
      </section>

      {/* Profil & Visi Misi */}
      <section className="info-desa">
        <div className="card">
          <h2>Profil Desa Lampisang Teungoh</h2>
          <p>
            Desa Lampisang Teungoh adalah salah satu gampong yang terletak di Kecamatan Seulimeum, Kabupaten Aceh Besar, Provinsi Aceh. Desa ini dikenal memiliki kekayaan alam yang melimpah serta budaya yang khas dan masih terjaga. Dengan bentang alam indah berupa perbukitan, persawahan, dan sumber air alami, Lampisang Teungoh menjadi salah satu desa yang potensial untuk dikembangkan.
            <br /><br />
            Selain kekayaan alam, masyarakat Desa Lampisang Teungoh juga memiliki keterampilan dalam menghasilkan berbagai produk lokal bernilai ekonomi seperti tepung janeng, asam sunti, dan kerajinan tangan dari daun kelapa. Hasil pertanian seperti padi, sayur-mayur, dan buah-buahan menjadi penopang utama perekonomian warga.
            <br /><br />
            Dalam bidang sosial, masyarakat desa hidup rukun dan saling membantu, terutama dalam pembangunan fasilitas umum seperti jalan, balai desa, dan tempat ibadah.
          </p>
        </div>

        <div className="card">
          <h2>Visi & Misi</h2>
          <h3>Visi</h3>
          <p>
            Mewujudkan Desa Lampisang Teungoh yang maju, mandiri, berbudaya, dan sejahtera dengan tetap menjaga nilai-nilai adat dan kearifan lokal.
          </p>
          <h3>Misi</h3>
          <ul>
            <li>Meningkatkan kualitas sumber daya manusia melalui pendidikan dan pelatihan.</li>
            <li>Mengembangkan potensi alam dan budaya untuk kesejahteraan masyarakat.</li>
            <li>Memperkuat gotong royong dan kebersamaan warga desa.</li>
            <li>Meningkatkan infrastruktur dan pelayanan publik.</li>
          </ul>
        </div>
      </section>

      {/* Kegiatan Desa */}
      <section className="kegiatan-desa">
        <div className="card kegiatan-card">
          <h2>Kegiatan Desa</h2>
          <Slider {...sliderSettings}>
            {kegiatanData.map((item, index) => (
              <div key={index} className="slide-item">
                <div className="media-wrapper">
                  {item.type === "video" ? (
                    <video controls>
                      <source src={item.src} type="video/mp4" />
                      Browser Anda tidak mendukung pemutaran video.
                    </video>
                  ) : (
                    <img src={item.src} alt={`Kegiatan ${index + 1}`} />
                  )}
                </div>
                <p className="kegiatan-desc">{item.desc}</p>
              </div>
            ))}
          </Slider>
        </div>
      </section>

      <section className="peta-desa">
        <div className="card kegiatan-desa">
        <h2 className="peta-title">Lokasi Gampong Lampisang Teungoh</h2>
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3977.3552092615637!2d95.5290802!3d5.3527529!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3040681223a10003%3A0x5c262791dd3fe8d6!2sLampisang%20Teungoh%2C%20Kec.%20Seulimeum%2C%20Kabupaten%20Aceh%20Besar%2C%20Aceh!5e0!3m2!1sid!2sid!4v1722600000000!5m2!1sid!2sid"
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Peta Desa"
        ></iframe>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-container">
          <div className="footer-left">
            <h3>Desa Lampisang Teungoh</h3>
            <p>Kecamatan Seulimeum, Kabupaten Aceh Besar, Aceh</p>
            <p>Email: <a href="mailto:lampisangteungoh333@gmail.com">lampisangteungoh333@gmail.com</a></p>
          </div>
          <div className="footer-right">
            <p>&copy; {new Date().getFullYear()} Desa Lampisang Teungoh</p>
            <p>Dibuat Oleh {" "}
            <Link to="/gallerykkn" className="footer-link">
            KKN REG 05 USM
            </Link>{" "}</p>
          </div>
        </div>
      </footer>
    </div>
  );
};
