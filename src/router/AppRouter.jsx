import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

import Home from "../pages/Home.jsx";
import Login from "../pages/login.jsx";
import Register from "../pages/register.jsx";
import Profile from "../pages/profil.jsx";
import DetailBuku from "../pages/detailBuku.jsx";
import Notifikasi from "../pages/notifikasi.jsx";
import PeminjamanAktif from "../pages/peminjamanAktif.jsx";
import PinjamBuku from "../pages/pinjamBuku.jsx";
import TotalBuku from "../pages/totalBuku.jsx";
import UbahPassword from "../pages/ubahPassword.jsx";
import LupaPassword from "../pages/lupaPassword.jsx";
import AdminDashboard from "../pages/AdminDashboard.jsx";
import MemberFines from "../pages/memberFines.jsx";
import Authors from "../pages/authors.jsx";
import AuthorDetail from "../pages/authorDetail.jsx";
import Categories from "../pages/categories.jsx";
import CategoryDetail from "../pages/categoryDetail.jsx";
import Sidebar from "../components/sidebar.jsx";

// Komponen pembungkus agar Sidebar bisa beradaptasi dengan route
function AppRoutes() {
  const location = useLocation();

  // Daftar halaman yang TIDAK menampilkan sidebar
  const hideSidebar = ["/", "/login", "/register", "/lupaPassword"].includes(
    location.pathname
  );

  return (
    <div style={{ display: "flex" }}>
      {/* Sidebar hanya tampil jika bukan halaman login/register */}
      {!hideSidebar && <Sidebar />}

      {/* Konten utama */}
      <div
        style={{
          flex: 1,
          marginLeft: hideSidebar ? "0" : "230px", // beri jarak agar konten tidak tertutup sidebar
          padding: "20px",
          transition: "margin 0.3s ease",
        }}
      >
        <Routes>
          {/* Halaman tanpa sidebar */}
          <Route path="/" element={<Login />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/lupaPassword" element={<LupaPassword />} />

          {/* Halaman dengan sidebar */}
          <Route path="/home" element={<Home />} />
          <Route path="/profil" element={<Profile />} />
          <Route path="/detailBuku" element={<DetailBuku />} />
          <Route path="/notification" element={<Notifikasi />} />
          <Route path="/peminjaman" element={<PeminjamanAktif />} />
          <Route path="/pinjamBuku" element={<PinjamBuku />} />
          <Route path="/pinjamBuku/:id" element={<PinjamBuku />} />
          <Route path="/totalBuku" element={<TotalBuku />} />
          <Route path="/ubahPassword" element={<UbahPassword />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/member-fines" element={<MemberFines />} />
          <Route path="/authors" element={<Authors />} />
          <Route path="/authors/:id" element={<AuthorDetail />} />
          <Route path="/categories" element={<Categories />} />
          <Route path="/categories/:id" element={<CategoryDetail />} />
        </Routes>
      </div>
    </div>
  );
}

// Komponen utama router aplikasi
export default function AppRouter() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
