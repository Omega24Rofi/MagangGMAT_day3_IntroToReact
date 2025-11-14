// ==========================================
// MODUL 2: PENGENALAN REACT
// ==========================================

// React adalah library JavaScript untuk membangun User Interface (UI)
// React menggunakan konsep component-based (berbasis komponen)

// ==========================================
// 1. IMPORT REACT
// ==========================================

// Import React dan ReactDOM untuk membuat aplikasi
import React from "react";
import ReactDOM from "react-dom/client";

// ==========================================
// 2. KOMPONEN DASAR - FUNCTIONAL COMPONENT
// ==========================================

// Komponen adalah building block dari aplikasi React
// Functional Component adalah function yang return JSX (HTML-like syntax)

// Contoh komponen sederhana tanpa props
function Welcome() {
  // Return JSX yang akan ditampilkan
  return (
    <div>
      <h1>Selamat Datang di React!</h1>
      <p>Ini adalah komponen React pertama saya</p>
    </div>
  );
}

// ==========================================
// 3. JSX (JavaScript XML)
// ==========================================

// JSX adalah syntax extension untuk JavaScript yang mirip HTML
// JSX memungkinkan kita menulis HTML di dalam JavaScript

function ContohJSX() {
  // Variabel JavaScript bisa digunakan di JSX dengan {}
  const nama = "Budi";
  const umur = 25;

  return (
    <div>
      {/* Ini adalah komentar di JSX */}
      <h2>Halo, {nama}!</h2>
      <p>Umur saya {umur} tahun</p>

      {/* Expression JavaScript bisa dimasukkan dalam {} */}
      <p>Tahun lahir: {2024 - umur}</p>

      {/* className digunakan sebagai pengganti class */}
      <div className="container">
        <p>Ini menggunakan className untuk CSS</p>
      </div>

      {/* Style inline menggunakan object JavaScript */}
      <p style={{ color: "blue", fontSize: "18px" }}>Teks berwarna biru</p>
    </div>
  );
}

// ==========================================
// 4. PROPS (Properties)
// ==========================================

// Props adalah cara untuk passing data dari parent ke child component
// Props bersifat read-only (tidak bisa diubah oleh component)

// Komponen dengan props
function Greeting(props) {
  // props adalah object yang berisi semua property yang dikirim
  return (
    <div>
      <h2>Halo, {props.nama}!</h2>
      <p>Selamat {props.waktu}</p>
    </div>
  );
}

// Destructuring props untuk lebih clean
function Card({ judul, deskripsi, gambar }) {
  // Langsung extract property dari props
  return (
    <div className="card">
      <img src={gambar} alt={judul} />
      <h3>{judul}</h3>
      <p>{deskripsi}</p>
    </div>
  );
}

// Menggunakan komponen dengan props
function ContohProps() {
  return (
    <div>
      {/* Passing props ke komponen */}
      <Greeting nama="Andi" waktu="Pagi" />
      <Greeting nama="Siti" waktu="Siang" />

      <Card
        judul="Belajar React"
        deskripsi="React adalah library untuk UI"
        gambar="react-logo.png"
      />
    </div>
  );
}

// ==========================================
// 5. STATE - useState Hook
// ==========================================

// State adalah data yang bisa berubah dalam komponen
// useState adalah React Hook untuk mengelola state

import { useState } from "react";

function Counter() {
  // useState mengembalikan [nilai state, fungsi untuk update state]
  // 0 adalah nilai awal state
  const [count, setCount] = useState(0);

  // Function untuk menambah count
  const tambah = () => {
    setCount(count + 1); // Update state dengan nilai baru
  };

  // Function untuk mengurangi count
  const kurang = () => {
    setCount(count - 1);
  };

  // Function untuk reset count
  const reset = () => {
    setCount(0);
  };

  return (
    <div>
      <h2>Counter: {count}</h2>
      {/* onClick adalah event handler untuk klik tombol */}
      <button onClick={tambah}>Tambah</button>
      <button onClick={kurang}>Kurang</button>
      <button onClick={reset}>Reset</button>
    </div>
  );
}

// Contoh state dengan input
function FormNama() {
  const [nama, setNama] = useState(""); // State untuk nama

  // Handler untuk perubahan input
  const handleChange = (event) => {
    // event.target.value adalah nilai input saat ini
    setNama(event.target.value);
  };

  return (
    <div>
      {/* value={nama} membuat input controlled component */}
      <input
        type="text"
        value={nama}
        onChange={handleChange}
        placeholder="Masukkan nama..."
      />
      <p>Halo, {nama}!</p>
    </div>
  );
}

// ==========================================
// 6. EVENT HANDLING
// ==========================================

// React menggunakan camelCase untuk event (onClick, onChange, dll)

function EventExample() {
  const [pesan, setPesan] = useState("");

  // Handler untuk click
  const handleClick = () => {
    setPesan("Tombol diklik!");
  };

  // Handler dengan parameter
  const handleClickDenganParam = (nama) => {
    setPesan(`Halo, ${nama}!`);
  };

  // Handler untuk submit form
  const handleSubmit = (event) => {
    event.preventDefault(); // Mencegah reload page
    alert("Form disubmit!");
  };

  return (
    <div>
      <button onClick={handleClick}>Klik Saya</button>

      {/* Menggunakan arrow function untuk passing parameter */}
      <button onClick={() => handleClickDenganParam("Budi")}>
        Klik untuk sapa Budi
      </button>

      <p>{pesan}</p>

      <form onSubmit={handleSubmit}>
        <input type="text" />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

// ==========================================
// 7. CONDITIONAL RENDERING
// ==========================================

// Menampilkan komponen berdasarkan kondisi tertentu

function LoginStatus() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Menggunakan if-else
  if (isLoggedIn) {
    return (
      <div>
        <h2>Selamat datang kembali!</h2>
        <button onClick={() => setIsLoggedIn(false)}>Logout</button>
      </div>
    );
  } else {
    return (
      <div>
        <h2>Silakan login</h2>
        <button onClick={() => setIsLoggedIn(true)}>Login</button>
      </div>
    );
  }
}

// Menggunakan ternary operator
function StatusPesan({ unread }) {
  return (
    <div>
      {/* condition ? true : false */}
      <h2>
        {unread > 0
          ? `Anda punya ${unread} pesan baru`
          : "Tidak ada pesan baru"}
      </h2>
    </div>
  );
}

// Menggunakan && untuk conditional rendering
function Notification({ show, message }) {
  return (
    <div>
      {/* Tampilkan hanya jika show === true */}
      {show && <div className="alert">{message}</div>}
    </div>
  );
}

// ==========================================
// 8. LISTS DAN KEYS
// ==========================================

// Rendering list/array data di React

function TodoList() {
  const [todos, setTodos] = useState([
    { id: 1, text: "Belajar React", selesai: false },
    { id: 2, text: "Buat Project", selesai: false },
    { id: 3, text: "Deploy App", selesai: false },
  ]);

  // Toggle status selesai
  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, selesai: !todo.selesai } : todo
      )
    );
  };

  return (
    <div>
      <h2>Daftar Todo</h2>
      <ul>
        {/* Map array untuk render list */}
        {/* key diperlukan untuk performance dan tracking */}
        {todos.map((todo) => (
          <li
            key={todo.id}
            style={{
              textDecoration: todo.selesai ? "line-through" : "none",
            }}
            onClick={() => toggleTodo(todo.id)}
          >
            {todo.text}
          </li>
        ))}
      </ul>
    </div>
  );
}

// Contoh list dengan data mahasiswa
function DaftarMahasiswa() {
  const mahasiswa = [
    { id: 1, nama: "Andi", nilai: 85 },
    { id: 2, nama: "Budi", nilai: 90 },
    { id: 3, nama: "Citra", nilai: 78 },
  ];

  return (
    <div>
      <h2>Daftar Mahasiswa</h2>
      <table>
        <thead>
          <tr>
            <th>No</th>
            <th>Nama</th>
            <th>Nilai</th>
            <th>Grade</th>
          </tr>
        </thead>
        <tbody>
          {mahasiswa.map((mhs, index) => (
            <tr key={mhs.id}>
              <td>{index + 1}</td>
              <td>{mhs.nama}</td>
              <td>{mhs.nilai}</td>
              <td>{mhs.nilai >= 80 ? "A" : "B"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ==========================================
// 9. useEffect Hook
// ==========================================

// useEffect untuk side effects (fetch data, subscription, dll)
// Dijalankan setelah render

import { useEffect } from "react";

function DataFetcher() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  // useEffect dengan dependency array kosong [] = run sekali saat mount
  useEffect(() => {
    console.log("Component mounted");

    // Simulasi fetch data dari API
    setTimeout(() => {
      const fakeData = [
        { id: 1, nama: "Item 1" },
        { id: 2, nama: "Item 2" },
        { id: 3, nama: "Item 3" },
      ];
      setData(fakeData);
      setLoading(false);
    }, 2000);

    // Cleanup function (opsional)
    return () => {
      console.log("Component will unmount");
    };
  }, []); // Dependency array kosong

  if (loading) {
    return <p>Loading data...</p>;
  }

  return (
    <div>
      <h2>Data dari API</h2>
      <ul>
        {data.map((item) => (
          <li key={item.id}>{item.nama}</li>
        ))}
      </ul>
    </div>
  );
}

// useEffect dengan dependency - run ketika dependency berubah
function Timer() {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  // useEffect ini run setiap kali isRunning berubah
  useEffect(() => {
    let interval = null;

    if (isRunning) {
      // Set interval untuk update seconds setiap 1 detik
      interval = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    }

    // Cleanup: clear interval saat component unmount atau isRunning berubah
    return () => {
      if (interval) {
        clearInterval(interval);
      }
    };
  }, [isRunning]); // Run ketika isRunning berubah

  return (
    <div>
      <h2>Timer: {seconds} detik</h2>
      <button onClick={() => setIsRunning(!isRunning)}>
        {isRunning ? "Pause" : "Start"}
      </button>
      <button onClick={() => setSeconds(0)}>Reset</button>
    </div>
  );
}

// ==========================================
// 10. FORM HANDLING
// ==========================================

// Mengelola form dengan multiple inputs

function RegistrationForm() {
  // State untuk form fields
  const [formData, setFormData] = useState({
    nama: "",
    email: "",
    password: "",
    gender: "",
    hobi: [],
  });

  // Handler untuk input text
  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormData({
      ...formData, // Spread existing data
      [name]: value, // Update field yang berubah
    });
  };

  // Handler untuk checkbox
  const handleCheckbox = (event) => {
    const { value, checked } = event.target;
    if (checked) {
      // Tambah ke array
      setFormData({
        ...formData,
        hobi: [...formData.hobi, value],
      });
    } else {
      // Hapus dari array
      setFormData({
        ...formData,
        hobi: formData.hobi.filter((h) => h !== value),
      });
    }
  };

  // Handler untuk submit
  const handleSubmit = (event) => {
    event.preventDefault();
    console.log("Data form:", formData);
    alert("Form berhasil disubmit! Cek console untuk data.");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Form Registrasi</h2>

      {/* Input Text */}
      <div>
        <label>Nama:</label>
        <input
          type="text"
          name="nama"
          value={formData.nama}
          onChange={handleInputChange}
          required
        />
      </div>

      {/* Input Email */}
      <div>
        <label>Email:</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleInputChange}
          required
        />
      </div>

      {/* Input Password */}
      <div>
        <label>Password:</label>
        <input
          type="password"
          name="password"
          value={formData.password}
          onChange={handleInputChange}
          required
        />
      </div>

      {/* Radio Button */}
      <div>
        <label>Gender:</label>
        <label>
          <input
            type="radio"
            name="gender"
            value="Laki-laki"
            checked={formData.gender === "Laki-laki"}
            onChange={handleInputChange}
          />
          Laki-laki
        </label>
        <label>
          <input
            type="radio"
            name="gender"
            value="Perempuan"
            checked={formData.gender === "Perempuan"}
            onChange={handleInputChange}
          />
          Perempuan
        </label>
      </div>

      {/* Checkbox */}
      <div>
        <label>Hobi:</label>
        <label>
          <input type="checkbox" value="Membaca" onChange={handleCheckbox} />
          Membaca
        </label>
        <label>
          <input type="checkbox" value="Olahraga" onChange={handleCheckbox} />
          Olahraga
        </label>
        <label>
          <input type="checkbox" value="Traveling" onChange={handleCheckbox} />
          Traveling
        </label>
      </div>

      <button type="submit">Daftar</button>
    </form>
  );
}

// ==========================================
// 11. COMPONENT COMPOSITION
// ==========================================

// Membuat komponen dari komponen lain (parent-child relationship)

// Child component
function Button({ onClick, children, variant = "primary" }) {
  const styles = {
    primary: { backgroundColor: "blue", color: "white" },
    secondary: { backgroundColor: "gray", color: "white" },
    danger: { backgroundColor: "red", color: "white" },
  };

  return (
    <button onClick={onClick} style={styles[variant]}>
      {children}
    </button>
  );
}

// Parent component
function Dashboard() {
  const handleSave = () => alert("Data disimpan!");
  const handleDelete = () => alert("Data dihapus!");
  const handleCancel = () => alert("Dibatalkan!");

  return (
    <div>
      <h1>Dashboard</h1>
      {/* children adalah konten di antara tag */}
      <Button onClick={handleSave} variant="primary">
        Simpan
      </Button>
      <Button onClick={handleDelete} variant="danger">
        Hapus
      </Button>
      <Button onClick={handleCancel} variant="secondary">
        Batal
      </Button>
    </div>
  );
}

// ==========================================
// 12. APLIKASI LENGKAP - TODO APP
// ==========================================

function TodoApp() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");
  const [filter, setFilter] = useState("all"); // all, active, completed

  // Tambah todo baru
  const addTodo = (e) => {
    e.preventDefault();
    if (input.trim() === "") return;

    const newTodo = {
      id: Date.now(),
      text: input,
      completed: false,
    };

    setTodos([...todos, newTodo]);
    setInput(""); // Reset input
  };

  // Toggle status completed
  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  // Hapus todo
  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  // Filter todos berdasarkan status
  const filteredTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true; // 'all'
  });

  // Hitung statistik
  const activeCount = todos.filter((t) => !t.completed).length;
  const completedCount = todos.filter((t) => t.completed).length;

  return (
    <div className="todo-app">
      <h1>Todo List</h1>

      {/* Form untuk tambah todo */}
      <form onSubmit={addTodo}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Apa yang ingin dikerjakan?"
        />
        <button type="submit">Tambah</button>
      </form>

      {/* Filter buttons */}
      <div className="filters">
        <button onClick={() => setFilter("all")}>Semua ({todos.length})</button>
        <button onClick={() => setFilter("active")}>
          Aktif ({activeCount})
        </button>
        <button onClick={() => setFilter("completed")}>
          Selesai ({completedCount})
        </button>
      </div>

      {/* List todos */}
      <ul className="todo-list">
        {filteredTodos.map((todo) => (
          <li key={todo.id} className={todo.completed ? "completed" : ""}>
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => toggleTodo(todo.id)}
            />
            <span
              style={{
                textDecoration: todo.completed ? "line-through" : "none",
                cursor: "pointer",
              }}
              onClick={() => toggleTodo(todo.id)}
            >
              {todo.text}
            </span>
            <button onClick={() => deleteTodo(todo.id)}>Hapus</button>
          </li>
        ))}
      </ul>

      {/* Empty state */}
      {filteredTodos.length === 0 && (
        <p style={{ textAlign: "center", color: "gray" }}>Tidak ada todo</p>
      )}
    </div>
  );
}

// ==========================================
// 13. RENDER APLIKASI KE DOM
// ==========================================

// Ini adalah entry point aplikasi React
// Pilih salah satu komponen untuk di-render

function App() {
  return (
    <div className="app">
      <h1>Belajar React - Contoh Komponen</h1>

      {/* Uncomment komponen yang ingin ditampilkan */}
      <Welcome />
      <ContohJSX />
      <ContohProps />
      <Counter />
      <FormNama />
      <EventExample />
      <LoginStatus />
      <StatusPesan unread={5} />
      <Notification show={true} message="Selamat datang!" />
      <TodoList />
      <DaftarMahasiswa />
      <DataFetcher />
      <Timer />
      <RegistrationForm />
      <Dashboard />

      {/* Aplikasi Lengkap */}
      <hr />
      <TodoApp />
    </div>
  );
}

// Render aplikasi ke DOM
// Pastikan ada element dengan id="root" di HTML
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);

// ==========================================
// AKHIR MODUL REACT
// ==========================================

export default App;
