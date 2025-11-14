// ==========================================
// MODUL 3A: CHART.JS - LIBRARY UNTUK VISUALISASI DATA
// ==========================================

// Chart.js adalah library JavaScript untuk membuat chart/grafik interaktif
// Mendukung berbagai jenis chart: line, bar, pie, doughnut, radar, dll

import React, { useEffect, useRef, useState } from "react";
import Chart from "chart.js/auto";

// ==========================================
// 1. LINE CHART (GRAFIK GARIS)
// ==========================================

// Grafik garis cocok untuk menampilkan trend data sepanjang waktu

function LineChartExample() {
  // useRef untuk menyimpan reference ke canvas element
  const chartRef = useRef(null);
  // useRef untuk menyimpan instance chart agar bisa di-destroy
  const chartInstance = useRef(null);

  useEffect(() => {
    // Ambil context 2D dari canvas
    const ctx = chartRef.current.getContext("2d");

    // Destroy chart lama jika ada (untuk prevent memory leak)
    if (chartInstance.current) {
      chartInstance.current.destroy();
    }

    // Buat chart baru
    chartInstance.current = new Chart(ctx, {
      type: "line", // Tipe chart: line (garis)
      data: {
        // Label untuk sumbu X
        labels: ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun"],
        datasets: [
          {
            label: "Penjualan 2024", // Label dataset
            data: [12, 19, 3, 5, 2, 3], // Data untuk setiap bulan
            borderColor: "rgb(75, 192, 192)", // Warna garis
            backgroundColor: "rgba(75, 192, 192, 0.2)", // Warna area di bawah garis
            borderWidth: 2, // Ketebalan garis
            tension: 0.4, // Smoothness garis (0 = lurus, 1 = sangat smooth)
            fill: true, // Isi area di bawah garis
          },
          {
            label: "Penjualan 2023",
            data: [10, 15, 8, 12, 6, 9],
            borderColor: "rgb(255, 99, 132)",
            backgroundColor: "rgba(255, 99, 132, 0.2)",
            borderWidth: 2,
            tension: 0.4,
            fill: true,
          },
        ],
      },
      options: {
        responsive: true, // Chart akan resize sesuai container
        maintainAspectRatio: true, // Pertahankan aspect ratio
        plugins: {
          title: {
            display: true, // Tampilkan judul
            text: "Grafik Penjualan Bulanan", // Teks judul
            font: {
              size: 18,
            },
          },
          legend: {
            display: true, // Tampilkan legend
            position: "top", // Posisi legend
          },
          tooltip: {
            enabled: true, // Aktifkan tooltip saat hover
            mode: "index", // Mode tooltip
            intersect: false, // Tooltip muncul tanpa harus tepat di titik
          },
        },
        scales: {
          y: {
            beginAtZero: true, // Mulai dari 0
            title: {
              display: true,
              text: "Jumlah (unit)",
            },
          },
          x: {
            title: {
              display: true,
              text: "Bulan",
            },
          },
        },
      },
    });

    // Cleanup: destroy chart saat component unmount
    return () => {
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }
    };
  }, []); // Empty dependency = run sekali saat mount

  return (
    <div style={{ width: "80%", margin: "20px auto" }}>
      <h2>Line Chart - Grafik Garis</h2>
      {/* Canvas element tempat chart di-render */}
      <canvas ref={chartRef}></canvas>
    </div>
  );
}

// ==========================================
// 2. BAR CHART (GRAFIK BATANG)
// ==========================================

// Grafik batang cocok untuk membandingkan data antar kategori

function BarChartExample() {
  const chartRef = useRef(null);
  const chartInstance = useRef(null);

  useEffect(() => {
    const ctx = chartRef.current.getContext("2d");

    if (chartInstance.current) {
      chartInstance.current.destroy();
    }

    chartInstance.current = new Chart(ctx, {
      type: "bar", // Tipe chart: bar (batang)
      data: {
        labels: [
          "Senin",
          "Selasa",
          "Rabu",
          "Kamis",
          "Jumat",
          "Sabtu",
          "Minggu",
        ],
        datasets: [
          {
            label: "Pengunjung",
            data: [65, 59, 80, 81, 56, 55, 40],
            backgroundColor: [
              // Warna berbeda untuk setiap batang
              "rgba(255, 99, 132, 0.7)",
              "rgba(54, 162, 235, 0.7)",
              "rgba(255, 206, 86, 0.7)",
              "rgba(75, 192, 192, 0.7)",
              "rgba(153, 102, 255, 0.7)",
              "rgba(255, 159, 64, 0.7)",
              "rgba(199, 199, 199, 0.7)",
            ],
            borderColor: [
              "rgba(255, 99, 132, 1)",
              "rgba(54, 162, 235, 1)",
              "rgba(255, 206, 86, 1)",
              "rgba(75, 192, 192, 1)",
              "rgba(153, 102, 255, 1)",
              "rgba(255, 159, 64, 1)",
              "rgba(199, 199, 199, 1)",
            ],
            borderWidth: 1,
            borderRadius: 5, // Sudut melengkung pada batang
          },
        ],
      },
      options: {
        responsive: true,
        plugins: {
          title: {
            display: true,
            text: "Jumlah Pengunjung per Hari",
            font: { size: 18 },
          },
          legend: {
            display: true,
            position: "top",
          },
        },
        scales: {
          y: {
            beginAtZero: true,
            title: {
              display: true,
              text: "Jumlah Pengunjung",
            },
          },
        },
      },
    });

    return () => {
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }
    };
  }, []);

  return (
    <div style={{ width: "80%", margin: "20px auto" }}>
      <h2>Bar Chart - Grafik Batang</h2>
      <canvas ref={chartRef}></canvas>
    </div>
  );
}

// ==========================================
// 3. PIE CHART (GRAFIK LINGKARAN)
// ==========================================

// Pie chart cocok untuk menampilkan proporsi/persentase data

function PieChartExample() {
  const chartRef = useRef(null);
  const chartInstance = useRef(null);

  useEffect(() => {
    const ctx = chartRef.current.getContext("2d");

    if (chartInstance.current) {
      chartInstance.current.destroy();
    }

    chartInstance.current = new Chart(ctx, {
      type: "pie", // Tipe chart: pie (lingkaran)
      data: {
        labels: ["Desktop", "Mobile", "Tablet"],
        datasets: [
          {
            label: "Penggunaan Device",
            data: [55, 35, 10], // Persentase atau nilai
            backgroundColor: [
              "rgba(54, 162, 235, 0.7)", // Biru
              "rgba(255, 99, 132, 0.7)", // Merah
              "rgba(255, 206, 86, 0.7)", // Kuning
            ],
            borderColor: [
              "rgba(54, 162, 235, 1)",
              "rgba(255, 99, 132, 1)",
              "rgba(255, 206, 86, 1)",
            ],
            borderWidth: 2,
          },
        ],
      },
      options: {
        responsive: true,
        plugins: {
          title: {
            display: true,
            text: "Distribusi Penggunaan Device",
            font: { size: 18 },
          },
          legend: {
            display: true,
            position: "right", // Legend di sebelah kanan
          },
          tooltip: {
            callbacks: {
              // Custom format tooltip untuk menampilkan persentase
              label: function (context) {
                const label = context.label || "";
                const value = context.parsed || 0;
                const total = context.dataset.data.reduce((a, b) => a + b, 0);
                const percentage = ((value / total) * 100).toFixed(1);
                return `${label}: ${value} (${percentage}%)`;
              },
            },
          },
        },
      },
    });

    return () => {
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }
    };
  }, []);

  return (
    <div style={{ width: "60%", margin: "20px auto" }}>
      <h2>Pie Chart - Grafik Lingkaran</h2>
      <canvas ref={chartRef}></canvas>
    </div>
  );
}

// ==========================================
// 4. DOUGHNUT CHART (GRAFIK DONAT)
// ==========================================

// Doughnut chart mirip pie chart tapi ada lubang di tengah

function DoughnutChartExample() {
  const chartRef = useRef(null);
  const chartInstance = useRef(null);

  useEffect(() => {
    const ctx = chartRef.current.getContext("2d");

    if (chartInstance.current) {
      chartInstance.current.destroy();
    }

    chartInstance.current = new Chart(ctx, {
      type: "doughnut", // Tipe chart: doughnut (donat)
      data: {
        labels: ["Sangat Puas", "Puas", "Cukup", "Tidak Puas"],
        datasets: [
          {
            label: "Tingkat Kepuasan",
            data: [45, 30, 15, 10],
            backgroundColor: [
              "rgba(75, 192, 192, 0.7)",
              "rgba(54, 162, 235, 0.7)",
              "rgba(255, 206, 86, 0.7)",
              "rgba(255, 99, 132, 0.7)",
            ],
            borderWidth: 2,
            // Cutout menentukan ukuran lubang (dalam %)
            cutout: "70%", // 70% dari radius adalah lubang
          },
        ],
      },
      options: {
        responsive: true,
        plugins: {
          title: {
            display: true,
            text: "Survey Kepuasan Pelanggan",
            font: { size: 18 },
          },
          legend: {
            display: true,
            position: "bottom",
          },
        },
      },
    });

    return () => {
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }
    };
  }, []);

  return (
    <div style={{ width: "60%", margin: "20px auto" }}>
      <h2>Doughnut Chart - Grafik Donat</h2>
      <canvas ref={chartRef}></canvas>
    </div>
  );
}

// ==========================================
// 5. RADAR CHART (GRAFIK RADAR)
// ==========================================

// Radar chart cocok untuk membandingkan multiple variabel

function RadarChartExample() {
  const chartRef = useRef(null);
  const chartInstance = useRef(null);

  useEffect(() => {
    const ctx = chartRef.current.getContext("2d");

    if (chartInstance.current) {
      chartInstance.current.destroy();
    }

    chartInstance.current = new Chart(ctx, {
      type: "radar", // Tipe chart: radar
      data: {
        labels: [
          "Komunikasi",
          "Kerja Tim",
          "Kreativitas",
          "Problem Solving",
          "Leadership",
        ],
        datasets: [
          {
            label: "Karyawan A",
            data: [85, 90, 75, 80, 70],
            backgroundColor: "rgba(255, 99, 132, 0.2)",
            borderColor: "rgb(255, 99, 132)",
            borderWidth: 2,
            pointBackgroundColor: "rgb(255, 99, 132)",
            pointBorderColor: "#fff",
            pointHoverBackgroundColor: "#fff",
            pointHoverBorderColor: "rgb(255, 99, 132)",
          },
          {
            label: "Karyawan B",
            data: [70, 85, 90, 85, 80],
            backgroundColor: "rgba(54, 162, 235, 0.2)",
            borderColor: "rgb(54, 162, 235)",
            borderWidth: 2,
            pointBackgroundColor: "rgb(54, 162, 235)",
            pointBorderColor: "#fff",
            pointHoverBackgroundColor: "#fff",
            pointHoverBorderColor: "rgb(54, 162, 235)",
          },
        ],
      },
      options: {
        responsive: true,
        plugins: {
          title: {
            display: true,
            text: "Evaluasi Kompetensi Karyawan",
            font: { size: 18 },
          },
          legend: {
            display: true,
            position: "top",
          },
        },
        scales: {
          r: {
            beginAtZero: true,
            max: 100, // Nilai maksimum
            ticks: {
              stepSize: 20, // Interval tick
            },
          },
        },
      },
    });

    return () => {
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }
    };
  }, []);

  return (
    <div style={{ width: "70%", margin: "20px auto" }}>
      <h2>Radar Chart - Grafik Radar</h2>
      <canvas ref={chartRef}></canvas>
    </div>
  );
}

// ==========================================
// 6. DYNAMIC CHART - Chart dengan Data yang Bisa Berubah
// ==========================================

function DynamicChartExample() {
  const chartRef = useRef(null);
  const chartInstance = useRef(null);

  // State untuk data yang dinamis
  const [chartData, setChartData] = useState([12, 19, 3, 5, 2, 3]);

  // Update chart ketika data berubah
  useEffect(() => {
    const ctx = chartRef.current.getContext("2d");

    if (chartInstance.current) {
      chartInstance.current.destroy();
    }

    chartInstance.current = new Chart(ctx, {
      type: "bar",
      data: {
        labels: ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun"],
        datasets: [
          {
            label: "Data Dinamis",
            data: chartData, // Menggunakan state
            backgroundColor: "rgba(75, 192, 192, 0.7)",
            borderColor: "rgba(75, 192, 192, 1)",
            borderWidth: 2,
          },
        ],
      },
      options: {
        responsive: true,
        plugins: {
          title: {
            display: true,
            text: "Chart dengan Data Dinamis",
            font: { size: 18 },
          },
        },
        scales: {
          y: {
            beginAtZero: true,
          },
        },
        // Animasi saat data berubah
        animation: {
          duration: 750, // Durasi animasi dalam ms
        },
      },
    });

    return () => {
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }
    };
  }, [chartData]); // Re-render chart ketika chartData berubah

  // Function untuk generate data random
  const randomizeData = () => {
    const newData = chartData.map(() => Math.floor(Math.random() * 100));
    setChartData(newData);
  };

  // Function untuk tambah data
  const addData = () => {
    setChartData([...chartData, Math.floor(Math.random() * 100)]);
  };

  // Function untuk reset data
  const resetData = () => {
    setChartData([12, 19, 3, 5, 2, 3]);
  };

  return (
    <div style={{ width: "80%", margin: "20px auto" }}>
      <h2>Dynamic Chart - Interaktif</h2>

      {/* Tombol kontrol */}
      <div style={{ marginBottom: "20px", textAlign: "center" }}>
        <button
          onClick={randomizeData}
          style={{ margin: "0 5px", padding: "10px 20px" }}
        >
          Randomize Data
        </button>
        <button
          onClick={addData}
          style={{ margin: "0 5px", padding: "10px 20px" }}
        >
          Tambah Data
        </button>
        <button
          onClick={resetData}
          style={{ margin: "0 5px", padding: "10px 20px" }}
        >
          Reset
        </button>
      </div>

      <canvas ref={chartRef}></canvas>
    </div>
  );
}

// ==========================================
// 7. MIXED CHART - Kombinasi Multiple Chart Types
// ==========================================

function MixedChartExample() {
  const chartRef = useRef(null);
  const chartInstance = useRef(null);

  useEffect(() => {
    const ctx = chartRef.current.getContext("2d");

    if (chartInstance.current) {
      chartInstance.current.destroy();
    }

    chartInstance.current = new Chart(ctx, {
      type: "bar", // Tipe default
      data: {
        labels: ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun"],
        datasets: [
          {
            type: "bar", // Dataset pertama: bar
            label: "Penjualan Produk",
            data: [65, 59, 80, 81, 56, 55],
            backgroundColor: "rgba(54, 162, 235, 0.7)",
            borderColor: "rgba(54, 162, 235, 1)",
            borderWidth: 2,
            order: 2, // Order rendering (lebih besar = di belakang)
          },
          {
            type: "line", // Dataset kedua: line
            label: "Target Penjualan",
            data: [50, 60, 70, 75, 80, 85],
            borderColor: "rgb(255, 99, 132)",
            backgroundColor: "rgba(255, 99, 132, 0.2)",
            borderWidth: 3,
            tension: 0.4,
            fill: false,
            order: 1, // Render di depan bar
          },
        ],
      },
      options: {
        responsive: true,
        plugins: {
          title: {
            display: true,
            text: "Penjualan vs Target - Mixed Chart",
            font: { size: 18 },
          },
          legend: {
            display: true,
            position: "top",
          },
        },
        scales: {
          y: {
            beginAtZero: true,
            title: {
              display: true,
              text: "Jumlah (unit)",
            },
          },
        },
      },
    });

    return () => {
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }
    };
  }, []);

  return (
    <div style={{ width: "80%", margin: "20px auto" }}>
      <h2>Mixed Chart - Kombinasi Bar & Line</h2>
      <canvas ref={chartRef}></canvas>
    </div>
  );
}

// ==========================================
// 8. APLIKASI LENGKAP - Dashboard dengan Multiple Charts
// ==========================================

function ChartJsDashboard() {
  return (
    <div style={{ padding: "20px", backgroundColor: "#f5f5f5" }}>
      <h1 style={{ textAlign: "center", marginBottom: "30px" }}>
        Dashboard Visualisasi Data dengan Chart.js
      </h1>

      {/* Info Box */}
      <div
        style={{
          backgroundColor: "#fff",
          padding: "15px",
          marginBottom: "20px",
          borderRadius: "8px",
          boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
        }}
      >
        <h3>Tentang Chart.js</h3>
        <p>
          Chart.js adalah library open-source untuk membuat chart/grafik yang
          responsif dan interaktif. Library ini mudah digunakan dan mendukung
          berbagai jenis visualisasi data.
        </p>
        <ul>
          <li>✓ Responsif dan mobile-friendly</li>
          <li>✓ Berbagai tipe chart (Line, Bar, Pie, Radar, dll)</li>
          <li>✓ Animasi smooth</li>
          <li>✓ Highly customizable</li>
          <li>✓ Interactive tooltips & legends</li>
        </ul>
      </div>

      {/* Grid layout untuk charts */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(500px, 1fr))",
          gap: "20px",
        }}
      >
        {/* Card untuk setiap chart */}
        <div
          style={{
            backgroundColor: "#fff",
            padding: "20px",
            borderRadius: "8px",
            boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
          }}
        >
          <LineChartExample />
        </div>

        <div
          style={{
            backgroundColor: "#fff",
            padding: "20px",
            borderRadius: "8px",
            boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
          }}
        >
          <BarChartExample />
        </div>

        <div
          style={{
            backgroundColor: "#fff",
            padding: "20px",
            borderRadius: "8px",
            boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
          }}
        >
          <PieChartExample />
        </div>

        <div
          style={{
            backgroundColor: "#fff",
            padding: "20px",
            borderRadius: "8px",
            boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
          }}
        >
          <DoughnutChartExample />
        </div>

        <div
          style={{
            backgroundColor: "#fff",
            padding: "20px",
            borderRadius: "8px",
            boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
          }}
        >
          <RadarChartExample />
        </div>

        <div
          style={{
            backgroundColor: "#fff",
            padding: "20px",
            borderRadius: "8px",
            boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
          }}
        >
          <MixedChartExample />
        </div>
      </div>

      {/* Dynamic Chart - Full Width */}
      <div
        style={{
          backgroundColor: "#fff",
          padding: "20px",
          marginTop: "20px",
          borderRadius: "8px",
          boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
        }}
      >
        <DynamicChartExample />
      </div>
    </div>
  );
}

// ==========================================
// EXPORT COMPONENT
// ==========================================

export default ChartJsDashboard;

// ==========================================
// CATATAN PENGGUNAAN:
// ==========================================
/*
1. Install Chart.js terlebih dahulu:
   npm install chart.js

2. Import component ini di file App.js atau index.js

3. Untuk menggunakan di HTML biasa (tanpa React):
   - Download Chart.js dari CDN
   - Buat canvas element: <canvas id="myChart"></canvas>
   - Inisialisasi chart dengan vanilla JavaScript

4. Tips Performance:
   - Selalu destroy chart lama sebelum buat yang baru
   - Gunakan shouldComponentUpdate atau React.memo untuk prevent re-render
   - Batasi jumlah data points untuk chart yang besar

5. Customization:
   - Semua warna, font, size bisa diubah di options
   - Bisa tambah plugins untuk fitur tambahan
   - Dokumentasi lengkap: https://www.chartjs.org/docs/
*/
