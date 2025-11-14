// ==========================================
// MAIN APP - Menggabungkan Semua Modul
// ==========================================

import React, { useState } from "react";
import ReactDOM from "react-dom/client";

// Import komponen dari modul-modul
// Catatan: Uncomment sesuai kebutuhan
// import ChartJsDashboard from './3-chartjs-examples';
// import LeafletDashboard from './4-leaflet-examples';

// ==========================================
// KOMPONEN UTAMA APLIKASI
// ==========================================

function App() {
  // State untuk tab yang aktif
  const [activeTab, setActiveTab] = useState("home");

  return (
    <div
      style={{
        fontFamily: "Arial, sans-serif",
        minHeight: "100vh",
        backgroundColor: "#f5f5f5",
      }}
    >
      {/* Header */}
      <header
        style={{
          backgroundColor: "#0066cc",
          color: "white",
          padding: "20px",
          textAlign: "center",
          boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
        }}
      >
        <h1 style={{ margin: 0 }}>📚 Modul Pembelajaran JavaScript & React</h1>
        <p style={{ margin: "10px 0 0 0", opacity: 0.9 }}>
          Basic JavaScript | React Introduction | Chart.js | Leaflet
        </p>
      </header>

      {/* Navigation Tabs */}
      <nav
        style={{
          backgroundColor: "white",
          padding: "15px 20px",
          boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
          display: "flex",
          gap: "10px",
          flexWrap: "wrap",
        }}
      >
        <TabButton
          active={activeTab === "home"}
          onClick={() => setActiveTab("home")}
        >
          🏠 Home
        </TabButton>
        <TabButton
          active={activeTab === "javascript"}
          onClick={() => setActiveTab("javascript")}
        >
          📝 JavaScript
        </TabButton>
        <TabButton
          active={activeTab === "react"}
          onClick={() => setActiveTab("react")}
        >
          ⚛️ React
        </TabButton>
        <TabButton
          active={activeTab === "chartjs"}
          onClick={() => setActiveTab("chartjs")}
        >
          📊 Chart.js
        </TabButton>
        <TabButton
          active={activeTab === "leaflet"}
          onClick={() => setActiveTab("leaflet")}
        >
          🗺️ Leaflet
        </TabButton>
      </nav>

      {/* Content */}
      <main style={{ padding: "20px" }}>
        {activeTab === "home" && <HomePage />}
        {activeTab === "javascript" && <JavaScriptPage />}
        {activeTab === "react" && <ReactPage />}
        {activeTab === "chartjs" && <ChartJsPage />}
        {activeTab === "leaflet" && <LeafletPage />}
      </main>

      {/* Footer */}
      <footer
        style={{
          backgroundColor: "#333",
          color: "white",
          padding: "20px",
          textAlign: "center",
          marginTop: "40px",
        }}
      >
        <p>© 2024 Modul Pembelajaran - Day 3 Magang</p>
        <p style={{ fontSize: "14px", opacity: 0.8 }}>
          Created with ❤️ using React
        </p>
      </footer>
    </div>
  );
}

// ==========================================
// KOMPONEN TAB BUTTON
// ==========================================

function TabButton({ active, onClick, children }) {
  return (
    <button
      onClick={onClick}
      style={{
        padding: "10px 20px",
        border: "none",
        borderRadius: "4px",
        cursor: "pointer",
        fontSize: "16px",
        fontWeight: active ? "bold" : "normal",
        backgroundColor: active ? "#0066cc" : "#e0e0e0",
        color: active ? "white" : "#333",
        transition: "all 0.3s ease",
      }}
      onMouseOver={(e) => {
        if (!active) {
          e.target.style.backgroundColor = "#d0d0d0";
        }
      }}
      onMouseOut={(e) => {
        if (!active) {
          e.target.style.backgroundColor = "#e0e0e0";
        }
      }}
    >
      {children}
    </button>
  );
}

// ==========================================
// KOMPONEN CARD
// ==========================================

function Card({ title, children, icon }) {
  return (
    <div
      style={{
        backgroundColor: "white",
        padding: "20px",
        borderRadius: "8px",
        boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
        marginBottom: "20px",
      }}
    >
      {title && (
        <h2
          style={{
            color: "#0066cc",
            marginTop: 0,
            marginBottom: "15px",
            paddingBottom: "10px",
            borderBottom: "2px solid #0066cc",
          }}
        >
          {icon && <span style={{ marginRight: "10px" }}>{icon}</span>}
          {title}
        </h2>
      )}
      {children}
    </div>
  );
}

// ==========================================
// HALAMAN HOME
// ==========================================

function HomePage() {
  return (
    <div>
      <Card title="Selamat Datang!" icon="👋">
        <p style={{ fontSize: "18px", lineHeight: "1.6" }}>
          Selamat datang di modul pembelajaran JavaScript, React, dan Library
          populer. Modul ini dirancang untuk membantu Anda memahami
          konsep-konsep dasar pemrograman web modern dengan contoh-contoh
          praktis dan interaktif.
        </p>
      </Card>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "20px",
        }}
      >
        <Card title="📝 JavaScript Dasar" icon="">
          <ul style={{ lineHeight: "1.8" }}>
            <li>Variabel dan Tipe Data</li>
            <li>Operator dan Kondisi</li>
            <li>Perulangan (Loop)</li>
            <li>Array dan Object</li>
            <li>Function</li>
            <li>DOM Manipulation</li>
            <li>ES6 Features</li>
            <li>Async/Promise</li>
          </ul>
          <p>
            File: <code>1-basic-javascript.js</code>
            <br />
            Demo: <code>demo-javascript.html</code>
          </p>
        </Card>

        <Card title="⚛️ React Introduction" icon="">
          <ul style={{ lineHeight: "1.8" }}>
            <li>Components & JSX</li>
            <li>Props & State</li>
            <li>Event Handling</li>
            <li>Conditional Rendering</li>
            <li>Lists & Keys</li>
            <li>Hooks (useState, useEffect)</li>
            <li>Form Handling</li>
            <li>Component Composition</li>
          </ul>
          <p>
            File: <code>2-basic-react.jsx</code>
          </p>
        </Card>

        <Card title="📊 Chart.js" icon="">
          <ul style={{ lineHeight: "1.8" }}>
            <li>Line Chart (Grafik Garis)</li>
            <li>Bar Chart (Grafik Batang)</li>
            <li>Pie Chart (Grafik Lingkaran)</li>
            <li>Doughnut Chart</li>
            <li>Radar Chart</li>
            <li>Mixed Chart</li>
            <li>Dynamic Chart</li>
            <li>Custom Styling</li>
          </ul>
          <p>
            File: <code>3-chartjs-examples.jsx</code>
          </p>
        </Card>

        <Card title="🗺️ Leaflet Maps" icon="">
          <ul style={{ lineHeight: "1.8" }}>
            <li>Basic Map</li>
            <li>Multiple Markers</li>
            <li>Custom Icon Markers</li>
            <li>Circles & Polygons</li>
            <li>Interactive Features</li>
            <li>Geolocation</li>
            <li>Popup & Tooltips</li>
            <li>Event Handling</li>
          </ul>
          <p>
            File: <code>4-leaflet-examples.jsx</code>
          </p>
        </Card>
      </div>

      <Card title="🚀 Cara Menggunakan" icon="">
        <h3>1. JavaScript Dasar</h3>
        <p>
          Buka file <code>demo-javascript.html</code> di browser untuk melihat
          demo interaktif.
        </p>
        <p>
          Atau jalankan file <code>1-basic-javascript.js</code> dengan Node.js:
        </p>
        <pre
          style={{
            backgroundColor: "#f4f4f4",
            padding: "10px",
            borderRadius: "4px",
            overflow: "auto",
          }}
        >
          node 1-basic-javascript.js
        </pre>

        <h3>2. React, Chart.js, dan Leaflet</h3>
        <p>Pastikan sudah install dependencies:</p>
        <pre
          style={{
            backgroundColor: "#f4f4f4",
            padding: "10px",
            borderRadius: "4px",
            overflow: "auto",
          }}
        >
          npm install react react-dom chart.js leaflet
        </pre>

        <p>
          Import komponen yang diinginkan di file ini (App.jsx) dan uncomment:
        </p>
        <pre
          style={{
            backgroundColor: "#f4f4f4",
            padding: "10px",
            borderRadius: "4px",
            overflow: "auto",
          }}
        >
          {`import ChartJsDashboard from './3-chartjs-examples';
import LeafletDashboard from './4-leaflet-examples';`}
        </pre>
      </Card>

      <Card title="📚 Sumber Belajar" icon="">
        <ul style={{ lineHeight: "1.8" }}>
          <li>
            <strong>JavaScript:</strong>{" "}
            <a
              href="https://developer.mozilla.org/en-US/docs/Web/JavaScript"
              target="_blank"
              rel="noopener noreferrer"
            >
              MDN Web Docs
            </a>
          </li>
          <li>
            <strong>React:</strong>{" "}
            <a
              href="https://react.dev/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Official React Documentation
            </a>
          </li>
          <li>
            <strong>Chart.js:</strong>{" "}
            <a
              href="https://www.chartjs.org/docs/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Chart.js Documentation
            </a>
          </li>
          <li>
            <strong>Leaflet:</strong>{" "}
            <a
              href="https://leafletjs.com/reference.html"
              target="_blank"
              rel="noopener noreferrer"
            >
              Leaflet Documentation
            </a>
          </li>
        </ul>
      </Card>
    </div>
  );
}

// ==========================================
// HALAMAN JAVASCRIPT
// ==========================================

function JavaScriptPage() {
  return (
    <div>
      <Card title="JavaScript Dasar" icon="📝">
        <p>
          JavaScript adalah bahasa pemrograman yang digunakan untuk membuat
          halaman web menjadi interaktif dan dinamis.
        </p>

        <h3>Materi yang Dipelajari:</h3>
        <ol style={{ lineHeight: "1.8" }}>
          <li>
            <strong>Variabel & Tipe Data</strong> - let, const, string, number,
            boolean
          </li>
          <li>
            <strong>Operator</strong> - Aritmatika, perbandingan, logika
          </li>
          <li>
            <strong>Kondisi</strong> - if-else, switch-case
          </li>
          <li>
            <strong>Perulangan</strong> - for, while, do-while
          </li>
          <li>
            <strong>Array</strong> - push, pop, map, filter, forEach
          </li>
          <li>
            <strong>Object</strong> - properties, methods
          </li>
          <li>
            <strong>Function</strong> - regular function, arrow function
          </li>
          <li>
            <strong>ES6 Features</strong> - destructuring, spread operator,
            template literals
          </li>
          <li>
            <strong>Async</strong> - Promise, async/await
          </li>
        </ol>

        <h3>File Source Code:</h3>
        <p>
          📄 <code>1-basic-javascript.js</code> - Kode lengkap dengan penjelasan
          <br />
          🌐 <code>demo-javascript.html</code> - Demo interaktif di browser
        </p>

        <h3>Cara Menjalankan:</h3>
        <div
          style={{
            backgroundColor: "#f4f4f4",
            padding: "15px",
            borderRadius: "4px",
            marginTop: "10px",
          }}
        >
          <p>
            <strong>Opsi 1: Node.js (Console)</strong>
          </p>
          <pre style={{ margin: "5px 0" }}>node 1-basic-javascript.js</pre>

          <p style={{ marginTop: "15px" }}>
            <strong>Opsi 2: Browser (Visual)</strong>
          </p>
          <pre style={{ margin: "5px 0" }}>
            Buka file demo-javascript.html di browser
          </pre>
        </div>
      </Card>
    </div>
  );
}

// ==========================================
// HALAMAN REACT
// ==========================================

function ReactPage() {
  return (
    <div>
      <Card title="React Introduction" icon="⚛️">
        <p>
          React adalah library JavaScript untuk membangun user interface (UI)
          yang interaktif dan dinamis dengan pendekatan component-based.
        </p>

        <h3>Konsep Penting:</h3>
        <ol style={{ lineHeight: "1.8" }}>
          <li>
            <strong>Components</strong> - Building blocks dari aplikasi React
          </li>
          <li>
            <strong>JSX</strong> - Syntax extension mirip HTML untuk JavaScript
          </li>
          <li>
            <strong>Props</strong> - Data yang dikirim dari parent ke child
            component
          </li>
          <li>
            <strong>State</strong> - Data internal component yang bisa berubah
          </li>
          <li>
            <strong>Hooks</strong> - useState untuk state, useEffect untuk side
            effects
          </li>
          <li>
            <strong>Event Handling</strong> - onClick, onChange, onSubmit
          </li>
          <li>
            <strong>Lists & Keys</strong> - Render array data dengan map()
          </li>
          <li>
            <strong>Forms</strong> - Controlled components untuk input
          </li>
        </ol>

        <h3>File Source Code:</h3>
        <p>
          📄 <code>2-basic-react.jsx</code> - Semua contoh React dengan
          penjelasan lengkap
        </p>

        <h3>Contoh Komponen React:</h3>
        <div
          style={{
            backgroundColor: "#f4f4f4",
            padding: "15px",
            borderRadius: "4px",
            marginTop: "10px",
          }}
        >
          <pre>{`function Counter() {
    const [count, setCount] = useState(0);
    
    return (
        <div>
            <h2>Count: {count}</h2>
            <button onClick={() => setCount(count + 1)}>
                Tambah
            </button>
        </div>
    );
}`}</pre>
        </div>
      </Card>
    </div>
  );
}

// ==========================================
// HALAMAN CHART.JS
// ==========================================

function ChartJsPage() {
  return (
    <div>
      <Card title="Chart.js - Visualisasi Data" icon="📊">
        <p>
          Chart.js adalah library untuk membuat grafik/chart yang responsif dan
          interaktif. Sangat cocok untuk dashboard dan visualisasi data.
        </p>

        <h3>Jenis Chart yang Tersedia:</h3>
        <ul style={{ lineHeight: "1.8" }}>
          <li>
            📈 <strong>Line Chart</strong> - Untuk menampilkan trend/perubahan
            data
          </li>
          <li>
            📊 <strong>Bar Chart</strong> - Untuk perbandingan data antar
            kategori
          </li>
          <li>
            🥧 <strong>Pie Chart</strong> - Untuk menampilkan
            proporsi/persentase
          </li>
          <li>
            🍩 <strong>Doughnut Chart</strong> - Pie chart dengan lubang di
            tengah
          </li>
          <li>
            🎯 <strong>Radar Chart</strong> - Untuk membandingkan multiple
            variabel
          </li>
          <li>
            📉 <strong>Mixed Chart</strong> - Kombinasi beberapa jenis chart
          </li>
        </ul>

        <h3>File Source Code:</h3>
        <p>
          📄 <code>3-chartjs-examples.jsx</code> - Dashboard lengkap dengan
          semua jenis chart
        </p>

        <h3>Instalasi:</h3>
        <div
          style={{
            backgroundColor: "#f4f4f4",
            padding: "15px",
            borderRadius: "4px",
            marginTop: "10px",
          }}
        >
          <pre>npm install chart.js</pre>
        </div>

        <h3>Fitur:</h3>
        <ul style={{ lineHeight: "1.8" }}>
          <li>✅ Responsif dan mobile-friendly</li>
          <li>✅ Animasi smooth</li>
          <li>✅ Interactive tooltips</li>
          <li>✅ Highly customizable</li>
          <li>✅ Support dynamic data</li>
        </ul>

        <p
          style={{
            marginTop: "20px",
            padding: "15px",
            backgroundColor: "#fff3cd",
            borderLeft: "4px solid #ffc107",
            borderRadius: "4px",
          }}
        >
          <strong>💡 Tips:</strong> Lihat file{" "}
          <code>3-chartjs-examples.jsx</code>
          untuk melihat implementasi lengkap semua jenis chart dengan komentar
          penjelasan detail.
        </p>
      </Card>
    </div>
  );
}

// ==========================================
// HALAMAN LEAFLET
// ==========================================

function LeafletPage() {
  return (
    <div>
      <Card title="Leaflet - Peta Interaktif" icon="🗺️">
        <p>
          Leaflet adalah library JavaScript open-source untuk peta interaktif
          yang mobile-friendly. Ringan (hanya ~39KB) namun sangat powerful.
        </p>

        <h3>Fitur yang Dipelajari:</h3>
        <ul style={{ lineHeight: "1.8" }}>
          <li>
            🗺️ <strong>Basic Map</strong> - Peta dasar dengan tile layer
          </li>
          <li>
            📍 <strong>Markers</strong> - Menambahkan marker di peta
          </li>
          <li>
            🎨 <strong>Custom Icons</strong> - Icon kustom untuk marker
          </li>
          <li>
            ⭕ <strong>Shapes</strong> - Circle, polygon, polyline, rectangle
          </li>
          <li>
            💬 <strong>Popups</strong> - Popup informasi di marker/shape
          </li>
          <li>
            🖱️ <strong>Events</strong> - Click, hover, zoom events
          </li>
          <li>
            📱 <strong>Geolocation</strong> - Deteksi lokasi user
          </li>
          <li>
            ✈️ <strong>Animation</strong> - FlyTo, animasi peta
          </li>
        </ul>

        <h3>File Source Code:</h3>
        <p>
          📄 <code>4-leaflet-examples.jsx</code> - Dashboard peta dengan
          berbagai contoh
        </p>

        <h3>Instalasi:</h3>
        <div
          style={{
            backgroundColor: "#f4f4f4",
            padding: "15px",
            borderRadius: "4px",
            marginTop: "10px",
          }}
        >
          <pre>npm install leaflet</pre>
          <p style={{ marginTop: "10px" }}>Jangan lupa import CSS:</p>
          <pre>import 'leaflet/dist/leaflet.css';</pre>
        </div>

        <h3>Tile Providers:</h3>
        <ul style={{ lineHeight: "1.8" }}>
          <li>OpenStreetMap (Gratis, tidak perlu API key)</li>
          <li>Mapbox (Perlu API key, styling lebih bagus)</li>
          <li>Google Maps (Perlu API key)</li>
          <li>Esri (Berbagai style map)</li>
        </ul>

        <p
          style={{
            marginTop: "20px",
            padding: "15px",
            backgroundColor: "#d1ecf1",
            borderLeft: "4px solid #0c5460",
            borderRadius: "4px",
          }}
        >
          <strong>💡 Tips:</strong> Container peta HARUS memiliki height yang
          explicit (tidak boleh auto atau 0). Lihat contoh di file source code.
        </p>
      </Card>
    </div>
  );
}

// ==========================================
// RENDER APP
// ==========================================

// Pastikan ada element dengan id="root" di HTML
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);

export default App;
