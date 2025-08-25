import React from "react";
import {
  Chart as ChartJS,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  CategoryScale,
  LinearScale,
  BarElement
} from "chart.js";
import { Bar } from "react-chartjs-2";
import '../style/AnggaranDesa.css';
import { Link } from 'react-router-dom';


ChartJS.register(Title, Tooltip, Legend, ArcElement, CategoryScale, LinearScale, BarElement);

const AnggaranDesa = () => {
  // Data APB berdasarkan gambar
  const apbData = {
    totalPendapatan: 827842776,
    pendapatanTransfer: 827842776,
    danaDesa: 606163000,
    alokasiDanaGampong: 210138930,
    bagiHasil: 11540846,
    retribusiDaerah: 0,
    surplus: 22585154,
    silpaTahunSebelumnya: 22585154
  };

  const bidangData = [
    {
      nama: "Penyelenggaraan Pemerintahan Gampong",
      anggaran: 331333204,
      icon: "🏛️",
      items: [
        { nama: "Penghasilan Tetap dan Tunjangan Keuchik", nilai: 29119680 },
        { nama: "Penghasilan Tetap dan Tunjangan Perangkat Gampong", nilai: 128653040 },
        { nama: "Tunjangan Imeum Meunasah", nilai: 12000000 },
        { nama: "Tunjangan BPIS Keterangsiaran", nilai: 2073600 },
        { nama: "Penyediaan Operasional Pemerintah Gampong", nilai: 51167179 },
        { nama: "Tunjangan Tuka Peut", nilai: 36900000 },
        { nama: "Biaya Koordinasi / Perjalanan Dinas Keuchik", nilai: 17000000 },
        { nama: "Pengadaan Infokus dan Laptop Gampong", nilai: 27000000 },
        { nama: "Musyawarah Perencanaan Gampong (APPG)", nilai: 5000000 },
        { nama: "Musyawarah Gampong Lainnya", nilai: 6000000 },
        { nama: "Penyusunan RAPPg/RPMG Gampong", nilai: 6750000 },
        { nama: "Penyusunan Dokumen APPg P dan LP 2024", nilai: 18895000 }
      ]
    },
    {
      nama: "Pelaksanaan Pembangunan Gampong",
      anggaran: 88885700,
      icon: "🏗️",
      items: [
        { nama: "Penyelenggaraan TPA", nilai: 10800000 },
        { nama: "Penyelenggaraan Posyandu", nilai: 57000000 },
        { nama: "Pembangunan / Rehabilitasi Drainase", nilai: 6000000 },
        { nama: "Pembangunan Tangga Akses ke Sungai", nilai: 12535700 },
        { nama: "Baliho  Infografis", nilai: 1500000}
      ]
    },
    {
      nama: "Pembinaan Masyarakat",
      anggaran: 206743970,
      icon: "👥",
      items: [
        { nama: "Peringatan Maulid Nabi", nilai: 11300000 },
        { nama: "Peringatan Nuzul Qur'an", nilai: 4150000 },
        { nama: "Peringatan Drah Laki-Laki", nilai: 9600000 },
        { nama: "Peringatan Drah Perempuan", nilai: 9600000 },
        { nama: "Memperingati Hari Kemerdekaan", nilai: 3950000 },
        { nama: "Honorarium Bilal Meunasah", nilai: 4800000 },
        { nama: "Pembangunan Pagar Lapangan Bola", nilai: 66373970 },
        { nama: "Operasional PMI", nilai: 10000000 },
        { nama: "Operasional PKK", nilai: 86990000 }
      ]
    },
    {
      nama: "Pemberdayaan Masyarakat",
      anggaran: 129380000,
      icon: "🌱",
      items: [
        { nama: "Pengadaan Pupuk dan Bibit Padi", nilai: 121380000 },
        { nama: "Kontribusi Pelatihan Bersama", nilai: 8000000 }
      ]
    },
    {
      nama: "Penanggulangan Bencana, Darurat dan Mendesak",
      anggaran: 94079761,
      icon: "🚨",
      items: [
        { nama: "Penanggulangan Bencana", nilai: 32879761 },
        { nama: "Kegiatan Penyaluran BLT 1% KK", nilai: 61200000 }
      ]
    }
  ];

  const totalBelanja = 850427930;

  // Data untuk chart
  const chartData = {
    labels: bidangData.map(item => {
      const shortName = item.nama.length > 20 
        ? item.nama.substring(0, 20) + '...' 
        : item.nama;
      return shortName.replace('Gampong', 'G.');
    }),
    datasets: [
      {
        label: "Anggaran (Rp)",
        data: bidangData.map(item => item.anggaran),
        backgroundColor: [
          "rgba(59, 130, 246, 0.8)",
          "rgba(16, 185, 129, 0.8)",
          "rgba(245, 158, 11, 0.8)",
          "rgba(139, 69, 19, 0.8)",
          "rgba(239, 68, 68, 0.8)"
        ],
        borderColor: [
          "rgba(59, 130, 246, 1)",
          "rgba(16, 185, 129, 1)",
          "rgba(245, 158, 11, 1)",
          "rgba(139, 69, 19, 1)",
          "rgba(239, 68, 68, 1)"
        ],
        borderWidth: 2,
        borderRadius: 8,
        borderSkipped: false,
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      title: { 
        display: true, 
        text: "Distribusi Anggaran Per Bidang",
        font: { size: 18, weight: 'bold' },
        color: '#1f2937',
        padding: 20
      },
      tooltip: {
        callbacks: {
          label: function(context) {
            return `Rp ${(context.parsed.y / 1000000).toFixed(1)}Jt`; 
          }
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          color: 'rgba(0,0,0,0.1)',
          drawBorder: false
        },
        ticks: {
          callback: function(value) {
            return 'Rp ' + (value / 1000000).toFixed(0) + 'Jt';
          },
          color: '#6b7280',
          font: { size: 12 }
        }
      },
      x: {
        grid: {
          display: false
        },
        ticks: {
          maxRotation: 45,
          color: '#6b7280',
          font: { size: 11 }
        }
      }
    },
    animation: {
      duration: 1000,
      easing: 'easeOutQuart'
    }
  };

  const formatRupiah = (amount) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(amount);
  };

  const formatRupiahShort = (amount) => {
    if (amount >= 1000000000) {
      return `Rp ${(amount / 1000000000).toFixed(1)}M`;
    } else if (amount >= 1000000) {
      return `Rp ${(amount / 1000000).toFixed(1)}Jt`;
    } else {
      return formatRupiah(amount);
    }
  };

  const getPercentage = (amount) => {
    return ((amount / totalBelanja) * 100).toFixed(1);
  };

  return (
    <div className="anggaran-container">
      {/* Header */}
      <div className="header-apb card kegiatan-desa">
        <div className="header-content">
          <div className="header-badge">APBGampong T.A 2024</div>
          <h1>Anggaran Pendapatan dan Belanja</h1>
          <h2>Gampong Lampisang Teungoh</h2>
          <p>Kec. Seulimeum, Kab. Aceh Besar</p>
          <div className="keuchik-info">
            <span>👤 Jamaluddin Fairus - Keuchik Gp. Lampisang Teungoh</span>
          </div>
        </div>
      </div>

      {/* Ringkasan Anggaran */}
      <div className="ringkasan-section">
        <h2>Ringkasan Anggaran</h2>
        
        <div className="summary-cards">
          <div className="summary-card pendapatan">
            <div className="card-icon">💰</div>
            <div className="card-content">
              <h4>Total Pendapatan</h4>
              <div className="amount-large">{formatRupiah(apbData.totalPendapatan)}</div>
            </div>
          </div>
          
          <div className="summary-card belanja">
            <div className="card-icon">📊</div>
            <div className="card-content">
              <h4>Total Belanja</h4>
              <div className="amount-large">{formatRupiah(totalBelanja)}</div>
            </div>
          </div>
          
          <div className="summary-card surplus">
            <div className="card-icon">📈</div>
            <div className="card-content">
              <h4>Surplus/Defisit</h4>
              <div className="amount-large surplus-amount">{formatRupiah(apbData.surplus)}</div>
            </div>
          </div>
        </div>

        <div className="pendapatan-detail">
          <h4>Rincian Pendapatan</h4>
          <div className="detail-grid">
            <div className="detail-item">
              <span className="detail-label">Dana Desa (DD)</span>
              <span className="detail-value">{formatRupiah(apbData.danaDesa)}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Alokasi Dana Gampong (ADG)</span>
              <span className="detail-value">{formatRupiah(apbData.alokasiDanaGampong)}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Bagi Hasil Pajak dan Retribusi</span>
              <span className="detail-value">{formatRupiah(apbData.bagiHasil)}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">SILPA Tahun Sebelumnya</span>
              <span className="detail-value">{formatRupiah(apbData.silpaTahunSebelumnya)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Content Layout */}
      <div className="anggaran-content">
        {/* Chart */}
        <div className="chart-section">
          <div className="anggaran-chart">
            <Bar data={chartData} options={chartOptions} />
          </div>
        </div>

        {/* Detail Bidang */}
        <div className="bidang-section">
          <h3>Rincian Anggaran Per Bidang</h3>
          
          <div className="bidang-grid">
            {bidangData.map((bidang, index) => (
              <div key={index} className={`bidang-card bidang-${index + 1}`}>
                <div className="bidang-header">
                  <div className="bidang-title">
                    <span className="bidang-icon">{bidang.icon}</span>
                    <div className="bidang-info">
                      <h4>{bidang.nama}</h4>
                      <span className="bidang-percentage">{getPercentage(bidang.anggaran)}% dari total</span>
                    </div>
                  </div>
                  <div className="bidang-total">
                    <span className="bidang-amount">{formatRupiahShort(bidang.anggaran)}</span>
                  </div>
                </div>
                
                <div className="bidang-items">
                  {bidang.items.map((item, itemIndex) => (
                    <div key={itemIndex} className="bidang-item">
                      <div className="item-content">
                        <span className="item-name">{item.nama}</span>
                        <span className="item-value">{formatRupiahShort(item.nilai)}</span>
                      </div>
                      <div className="item-progress">
                        <div 
                          className="progress-bar" 
                          style={{width: `${(item.nilai / bidang.anggaran) * 100}%`}}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          
          <div className="total-section">
            <div className="total-belanja">
              <h2>
                <span className="total-icon">💼</span>
                Jumlah Total Belanja: {formatRupiah(totalBelanja)}
              </h2>
            </div>
          </div>
        </div>
      </div>

      <Link to="/" className="back-button">
       ⬅ Kembali ke Beranda
      </Link>
    </div>
  );
};

export default AnggaranDesa;


