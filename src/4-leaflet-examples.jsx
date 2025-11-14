// ==========================================
// MODUL 3B: LEAFLET - LIBRARY UNTUK PETA INTERAKTIF
// ==========================================

// Leaflet adalah library JavaScript open-source untuk peta interaktif mobile-friendly
// Ringan, mudah digunakan, dan sangat powerful untuk aplikasi berbasis maps

import React, { useEffect, useRef, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Fix icon issue dengan Leaflet di React
// Leaflet membutuhkan icon marker yang harus di-import manual
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

// ==========================================
// 1. BASIC MAP - Peta Dasar
// ==========================================

function BasicMap() {
  // useRef untuk menyimpan reference ke div container peta
  const mapRef = useRef(null);
  // useRef untuk menyimpan instance peta agar bisa diakses di cleanup
  const mapInstance = useRef(null);

  useEffect(() => {
    // Cek apakah map sudah diinisialisasi (prevent double initialization)
    if (mapInstance.current) return;

    // Inisialisasi peta
    // Parameter: [latitude, longitude], zoom level
    const map = L.map(mapRef.current).setView([-6.2088, 106.8456], 13);

    // Simpan instance map
    mapInstance.current = map;

    // Tambahkan tile layer (layer dasar peta)
    // OpenStreetMap adalah provider tile gratis dan open-source
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "© OpenStreetMap contributors", // Credit
      maxZoom: 19, // Zoom maksimum yang diizinkan
      minZoom: 3, // Zoom minimum
    }).addTo(map);

    // Tambahkan marker di Jakarta
    const marker = L.marker([-6.2088, 106.8456]).addTo(map);

    // Tambahkan popup ke marker
    marker.bindPopup("<b>Jakarta</b><br>Ibu Kota Indonesia").openPopup();

    // Cleanup: hapus peta saat component unmount
    return () => {
      if (mapInstance.current) {
        mapInstance.current.remove();
        mapInstance.current = null;
      }
    };
  }, []); // Empty dependency = run sekali saat mount

  return (
    <div style={{ width: "100%", margin: "20px 0" }}>
      <h2>Basic Map - Peta Dasar</h2>
      <p>Peta interaktif sederhana dengan marker di Jakarta</p>
      {/* Div container untuk peta - HARUS punya height */}
      <div
        ref={mapRef}
        style={{
          height: "400px",
          width: "100%",
          borderRadius: "8px",
          overflow: "hidden",
        }}
      ></div>
    </div>
  );
}

// ==========================================
// 2. MULTIPLE MARKERS - Banyak Marker
// ==========================================

function MultipleMarkersMap() {
  const mapRef = useRef(null);
  const mapInstance = useRef(null);

  useEffect(() => {
    if (mapInstance.current) return;

    // Inisialisasi peta centered di Indonesia
    const map = L.map(mapRef.current).setView([-2.5489, 118.0149], 5);
    mapInstance.current = map;

    // Tambahkan tile layer
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "© OpenStreetMap contributors",
      maxZoom: 19,
    }).addTo(map);

    // Data kota-kota besar di Indonesia
    const cities = [
      {
        name: "Jakarta",
        lat: -6.2088,
        lng: 106.8456,
        info: "Ibu Kota Indonesia",
      },
      { name: "Surabaya", lat: -7.2575, lng: 112.7521, info: "Kota Pahlawan" },
      { name: "Bandung", lat: -6.9175, lng: 107.6191, info: "Kota Kembang" },
      {
        name: "Medan",
        lat: 3.5952,
        lng: 98.6722,
        info: "Kota terbesar di Sumatera",
      },
      { name: "Makassar", lat: -5.1477, lng: 119.4327, info: "Kota Daeng" },
      { name: "Yogyakarta", lat: -7.7956, lng: 110.3695, info: "Kota Budaya" },
    ];

    // Loop untuk tambahkan marker untuk setiap kota
    cities.forEach((city) => {
      // Buat marker
      const marker = L.marker([city.lat, city.lng]).addTo(map);

      // Buat popup dengan konten HTML
      const popupContent = `
                <div style="text-align: center;">
                    <h3 style="margin: 5px 0;">${city.name}</h3>
                    <p style="margin: 5px 0;">${city.info}</p>
                    <small>Lat: ${city.lat}, Lng: ${city.lng}</small>
                </div>
            `;

      // Bind popup ke marker
      marker.bindPopup(popupContent);

      // Event listener ketika marker diklik
      marker.on("click", function () {
        console.log(`Marker ${city.name} diklik!`);
      });
    });

    return () => {
      if (mapInstance.current) {
        mapInstance.current.remove();
        mapInstance.current = null;
      }
    };
  }, []);

  return (
    <div style={{ width: "100%", margin: "20px 0" }}>
      <h2>Multiple Markers - Banyak Marker</h2>
      <p>Peta dengan marker di berbagai kota besar Indonesia</p>
      <div
        ref={mapRef}
        style={{
          height: "400px",
          width: "100%",
          borderRadius: "8px",
          overflow: "hidden",
        }}
      ></div>
    </div>
  );
}

// ==========================================
// 3. CUSTOM MARKERS - Marker dengan Icon Custom
// ==========================================

function CustomMarkersMap() {
  const mapRef = useRef(null);
  const mapInstance = useRef(null);

  useEffect(() => {
    if (mapInstance.current) return;

    const map = L.map(mapRef.current).setView([-6.2088, 106.8456], 12);
    mapInstance.current = map;

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "© OpenStreetMap contributors",
    }).addTo(map);

    // Buat custom icon untuk restaurant
    const restaurantIcon = L.icon({
      iconUrl:
        "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png",
      shadowUrl:
        "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
      iconSize: [25, 41], // Ukuran icon
      iconAnchor: [12, 41], // Titik anchor icon
      popupAnchor: [1, -34], // Posisi popup relatif ke icon
      shadowSize: [41, 41], // Ukuran shadow
    });

    // Custom icon untuk hotel
    const hotelIcon = L.icon({
      iconUrl:
        "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-blue.png",
      shadowUrl:
        "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
      iconSize: [25, 41],
      iconAnchor: [12, 41],
      popupAnchor: [1, -34],
      shadowSize: [41, 41],
    });

    // Custom icon untuk tourist spot
    const touristIcon = L.icon({
      iconUrl:
        "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-green.png",
      shadowUrl:
        "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
      iconSize: [25, 41],
      iconAnchor: [12, 41],
      popupAnchor: [1, -34],
      shadowSize: [41, 41],
    });

    // Data lokasi dengan kategori
    const locations = [
      {
        name: "Monas",
        lat: -6.1754,
        lng: 106.8272,
        type: "tourist",
        desc: "Monumen Nasional",
      },
      {
        name: "Grand Indonesia",
        lat: -6.1951,
        lng: 106.823,
        type: "restaurant",
        desc: "Shopping & Dining",
      },
      {
        name: "Hotel Indonesia",
        lat: -6.1944,
        lng: 106.8229,
        type: "hotel",
        desc: "Historic Hotel",
      },
      {
        name: "Kota Tua",
        lat: -6.135,
        lng: 106.8133,
        type: "tourist",
        desc: "Old Town Jakarta",
      },
    ];

    // Tambahkan marker dengan icon sesuai kategori
    locations.forEach((loc) => {
      let icon;
      if (loc.type === "restaurant") icon = restaurantIcon;
      else if (loc.type === "hotel") icon = hotelIcon;
      else icon = touristIcon;

      const marker = L.marker([loc.lat, loc.lng], { icon: icon }).addTo(map);
      marker.bindPopup(`<b>${loc.name}</b><br>${loc.desc}`);
    });

    return () => {
      if (mapInstance.current) {
        mapInstance.current.remove();
        mapInstance.current = null;
      }
    };
  }, []);

  return (
    <div style={{ width: "100%", margin: "20px 0" }}>
      <h2>Custom Markers - Icon Kustom</h2>
      <p>Marker dengan icon berbeda untuk kategori berbeda</p>
      <div style={{ marginBottom: "10px" }}>
        <span style={{ color: "red" }}>🔴 Restaurant</span> |
        <span style={{ color: "blue" }}> 🔵 Hotel</span> |
        <span style={{ color: "green" }}> 🟢 Tourist Spot</span>
      </div>
      <div
        ref={mapRef}
        style={{
          height: "400px",
          width: "100%",
          borderRadius: "8px",
          overflow: "hidden",
        }}
      ></div>
    </div>
  );
}

// ==========================================
// 4. CIRCLES AND POLYGONS - Shapes di Peta
// ==========================================

function ShapesMap() {
  const mapRef = useRef(null);
  const mapInstance = useRef(null);

  useEffect(() => {
    if (mapInstance.current) return;

    const map = L.map(mapRef.current).setView([-6.2088, 106.8456], 12);
    mapInstance.current = map;

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "© OpenStreetMap contributors",
    }).addTo(map);

    // CIRCLE - Lingkaran
    // Parameter: [lat, lng], {options}
    const circle = L.circle([-6.2088, 106.8456], {
      color: "red", // Warna border
      fillColor: "#f03", // Warna fill
      fillOpacity: 0.3, // Transparansi fill (0-1)
      radius: 2000, // Radius dalam meter
    }).addTo(map);

    circle.bindPopup("Area dengan radius 2km dari pusat Jakarta");

    // POLYGON - Bentuk bebas
    // Parameter: array of [lat, lng] coordinates
    const polygon = L.polygon(
      [
        [-6.1754, 106.8272], // Monas
        [-6.2088, 106.8456], // Jakarta Center
        [-6.1944, 106.8229], // HI
        [-6.135, 106.8133], // Kota Tua
      ],
      {
        color: "blue",
        fillColor: "#30f",
        fillOpacity: 0.2,
      }
    ).addTo(map);

    polygon.bindPopup("Area wisata utama Jakarta");

    // POLYLINE - Garis
    // Bisa digunakan untuk rute atau jalan
    const polyline = L.polyline(
      [
        [-6.1754, 106.8272],
        [-6.1944, 106.8229],
        [-6.2088, 106.8456],
      ],
      {
        color: "green",
        weight: 4, // Ketebalan garis
        opacity: 0.7,
        dashArray: "10, 10", // Garis putus-putus
      }
    ).addTo(map);

    polyline.bindPopup("Rute wisata");

    // RECTANGLE - Persegi panjang
    const rectangle = L.rectangle(
      [
        [-6.25, 106.8], // Southwest corner
        [-6.2, 106.9], // Northeast corner
      ],
      {
        color: "orange",
        fillColor: "#fa0",
        fillOpacity: 0.2,
      }
    ).addTo(map);

    rectangle.bindPopup("Area persegi panjang");

    return () => {
      if (mapInstance.current) {
        mapInstance.current.remove();
        mapInstance.current = null;
      }
    };
  }, []);

  return (
    <div style={{ width: "100%", margin: "20px 0" }}>
      <h2>Circles & Polygons - Bentuk di Peta</h2>
      <p>Menampilkan berbagai bentuk: circle, polygon, polyline, rectangle</p>
      <div
        ref={mapRef}
        style={{
          height: "400px",
          width: "100%",
          borderRadius: "8px",
          overflow: "hidden",
        }}
      ></div>
    </div>
  );
}

// ==========================================
// 5. INTERACTIVE MAP - Peta dengan Interaksi
// ==========================================

function InteractiveMap() {
  const mapRef = useRef(null);
  const mapInstance = useRef(null);
  const [clickInfo, setClickInfo] = useState(null);
  const [markerCount, setMarkerCount] = useState(0);

  useEffect(() => {
    if (mapInstance.current) return;

    const map = L.map(mapRef.current).setView([-6.2088, 106.8456], 13);
    mapInstance.current = map;

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "© OpenStreetMap contributors",
    }).addTo(map);

    // Event listener untuk click di peta
    map.on("click", function (e) {
      // e.latlng berisi koordinat yang diklik
      const { lat, lng } = e.latlng;

      // Update state dengan info koordinat
      setClickInfo({
        lat: lat.toFixed(4),
        lng: lng.toFixed(4),
      });

      // Tambahkan marker di lokasi yang diklik
      const marker = L.marker([lat, lng]).addTo(map);
      marker
        .bindPopup(
          `
                <b>Marker Baru</b><br>
                Lat: ${lat.toFixed(4)}<br>
                Lng: ${lng.toFixed(4)}
            `
        )
        .openPopup();

      // Update counter
      setMarkerCount((prev) => prev + 1);
    });

    // Event listener untuk zoom
    map.on("zoomend", function () {
      const zoomLevel = map.getZoom();
      console.log("Zoom level:", zoomLevel);
    });

    // Event listener untuk move
    map.on("moveend", function () {
      const center = map.getCenter();
      console.log("Map center:", center);
    });

    return () => {
      if (mapInstance.current) {
        mapInstance.current.remove();
        mapInstance.current = null;
      }
    };
  }, []);

  // Function untuk reset peta
  const resetMap = () => {
    if (mapInstance.current) {
      // Remove semua layers kecuali tile layer
      mapInstance.current.eachLayer((layer) => {
        if (layer instanceof L.Marker) {
          mapInstance.current.removeLayer(layer);
        }
      });
      setMarkerCount(0);
      setClickInfo(null);
    }
  };

  // Function untuk fly to location dengan animasi
  const flyToLocation = () => {
    if (mapInstance.current) {
      mapInstance.current.flyTo([-6.1754, 106.8272], 15, {
        duration: 2, // Durasi animasi dalam detik
      });
    }
  };

  return (
    <div style={{ width: "100%", margin: "20px 0" }}>
      <h2>Interactive Map - Peta Interaktif</h2>
      <p>Klik di peta untuk menambahkan marker</p>

      {/* Info Panel */}
      <div
        style={{
          padding: "10px",
          backgroundColor: "#f0f0f0",
          marginBottom: "10px",
          borderRadius: "4px",
        }}
      >
        <strong>Marker ditambahkan: {markerCount}</strong>
        {clickInfo && (
          <span style={{ marginLeft: "20px" }}>
            Lokasi terakhir: {clickInfo.lat}, {clickInfo.lng}
          </span>
        )}
      </div>

      {/* Control Buttons */}
      <div style={{ marginBottom: "10px" }}>
        <button
          onClick={resetMap}
          style={{ marginRight: "10px", padding: "8px 16px" }}
        >
          Reset Map
        </button>
        <button onClick={flyToLocation} style={{ padding: "8px 16px" }}>
          Fly to Monas
        </button>
      </div>

      <div
        ref={mapRef}
        style={{
          height: "400px",
          width: "100%",
          borderRadius: "8px",
          overflow: "hidden",
          cursor: "crosshair",
        }}
      ></div>
    </div>
  );
}

// ==========================================
// 6. GEOLOCATION - Deteksi Lokasi User
// ==========================================

function GeolocationMap() {
  const mapRef = useRef(null);
  const mapInstance = useRef(null);
  const [locationStatus, setLocationStatus] = useState(
    "Klik tombol untuk deteksi lokasi"
  );

  useEffect(() => {
    if (mapInstance.current) return;

    // Default view di Indonesia
    const map = L.map(mapRef.current).setView([-2.5489, 118.0149], 5);
    mapInstance.current = map;

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "© OpenStreetMap contributors",
    }).addTo(map);

    return () => {
      if (mapInstance.current) {
        mapInstance.current.remove();
        mapInstance.current = null;
      }
    };
  }, []);

  // Function untuk mendapatkan lokasi user
  const getUserLocation = () => {
    if (!navigator.geolocation) {
      setLocationStatus("Geolocation tidak didukung oleh browser Anda");
      return;
    }

    setLocationStatus("Mencari lokasi Anda...");

    // Gunakan Geolocation API
    navigator.geolocation.getCurrentPosition(
      // Success callback
      (position) => {
        const { latitude, longitude } = position.coords;

        // Pindahkan peta ke lokasi user
        mapInstance.current.setView([latitude, longitude], 15);

        // Tambahkan marker di lokasi user
        const marker = L.marker([latitude, longitude]).addTo(
          mapInstance.current
        );
        marker
          .bindPopup(
            `
                    <b>Lokasi Anda</b><br>
                    Lat: ${latitude.toFixed(4)}<br>
                    Lng: ${longitude.toFixed(4)}
                `
          )
          .openPopup();

        // Tambahkan circle untuk akurasi
        L.circle([latitude, longitude], {
          radius: position.coords.accuracy,
          color: "blue",
          fillColor: "#30f",
          fillOpacity: 0.1,
        }).addTo(mapInstance.current);

        setLocationStatus(
          `Lokasi ditemukan! Akurasi: ${position.coords.accuracy.toFixed(0)}m`
        );
      },
      // Error callback
      (error) => {
        let errorMsg = "Gagal mendapatkan lokasi";
        if (error.code === 1) errorMsg = "Izin lokasi ditolak";
        else if (error.code === 2) errorMsg = "Lokasi tidak tersedia";
        else if (error.code === 3) errorMsg = "Timeout";

        setLocationStatus(errorMsg);
      },
      // Options
      {
        enableHighAccuracy: true, // Akurasi tinggi
        timeout: 10000, // Timeout 10 detik
        maximumAge: 0, // Jangan gunakan cache
      }
    );
  };

  return (
    <div style={{ width: "100%", margin: "20px 0" }}>
      <h2>Geolocation - Deteksi Lokasi</h2>
      <p>Gunakan fitur geolocation untuk menemukan posisi Anda</p>

      <div style={{ marginBottom: "10px" }}>
        <button
          onClick={getUserLocation}
          style={{ padding: "10px 20px", fontSize: "16px" }}
        >
          📍 Cari Lokasi Saya
        </button>
        <span style={{ marginLeft: "15px", color: "#666" }}>
          {locationStatus}
        </span>
      </div>

      <div
        ref={mapRef}
        style={{
          height: "400px",
          width: "100%",
          borderRadius: "8px",
          overflow: "hidden",
        }}
      ></div>
    </div>
  );
}

// ==========================================
// 7. APLIKASI LENGKAP - Dashboard Leaflet
// ==========================================

function LeafletDashboard() {
  return (
    <div style={{ padding: "20px", backgroundColor: "#f5f5f5" }}>
      <h1 style={{ textAlign: "center", marginBottom: "30px" }}>
        Dashboard Peta Interaktif dengan Leaflet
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
        <h3>Tentang Leaflet</h3>
        <p>
          Leaflet adalah library JavaScript open-source untuk peta interaktif
          yang mobile-friendly. Library ini ringan (hanya ~39KB) namun sangat
          powerful.
        </p>
        <ul>
          <li>✓ Open-source dan gratis</li>
          <li>✓ Mobile-friendly dan responsif</li>
          <li>✓ Mendukung berbagai tile providers</li>
          <li>✓ Plugin ecosystem yang kaya</li>
          <li>✓ Easy to use API</li>
        </ul>
      </div>

      {/* Maps Grid */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "20px",
        }}
      >
        <div
          style={{
            backgroundColor: "#fff",
            padding: "20px",
            borderRadius: "8px",
            boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
          }}
        >
          <BasicMap />
        </div>

        <div
          style={{
            backgroundColor: "#fff",
            padding: "20px",
            borderRadius: "8px",
            boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
          }}
        >
          <MultipleMarkersMap />
        </div>

        <div
          style={{
            backgroundColor: "#fff",
            padding: "20px",
            borderRadius: "8px",
            boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
          }}
        >
          <CustomMarkersMap />
        </div>

        <div
          style={{
            backgroundColor: "#fff",
            padding: "20px",
            borderRadius: "8px",
            boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
          }}
        >
          <ShapesMap />
        </div>

        <div
          style={{
            backgroundColor: "#fff",
            padding: "20px",
            borderRadius: "8px",
            boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
          }}
        >
          <InteractiveMap />
        </div>

        <div
          style={{
            backgroundColor: "#fff",
            padding: "20px",
            borderRadius: "8px",
            boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
          }}
        >
          <GeolocationMap />
        </div>
      </div>
    </div>
  );
}

// ==========================================
// EXPORT COMPONENT
// ==========================================

export default LeafletDashboard;

// ==========================================
// CATATAN PENGGUNAAN:
// ==========================================
/*
1. Install Leaflet terlebih dahulu:
   npm install leaflet
   npm install @types/leaflet (jika pakai TypeScript)

2. Import CSS Leaflet di file utama atau component:
   import 'leaflet/dist/leaflet.css';

3. Pastikan container peta punya height yang jelas (bukan auto/0)

4. Untuk production, bisa gunakan tile providers lain:
   - Mapbox (perlu API key, lebih bagus styling)
   - Google Maps (perlu API key)
   - OpenStreetMap (gratis, tidak perlu key)
   - Esri (berbagai style)

5. Tips Performance:
   - Limit jumlah markers jika banyak (gunakan clustering)
   - Cleanup map instance saat unmount
   - Gunakan marker clustering untuk banyak markers

6. Plugins Populer:
   - Leaflet.markercluster - untuk cluster markers
   - Leaflet.draw - untuk drawing tools
   - Leaflet.heat - untuk heatmap
   - Leaflet.routing - untuk routing/direction

7. Dokumentasi lengkap: https://leafletjs.com/reference.html
*/
