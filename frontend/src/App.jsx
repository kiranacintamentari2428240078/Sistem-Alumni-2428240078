import { Navigate, Route, Routes } from 'react-router';
import Layout from './components/Layout.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import Alumni from './pages/Alumni.jsx';
import ProdiPage from './pages/ProdiPage.jsx';
import FormAlumni from './pages/FormAlumni.jsx';
import FormProdi from './pages/FormProdi.jsx';
import Register from './pages/Register.jsx';
import Login from './pages/Login.jsx';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Navigate to="/alumni" replace />} />

        {/* Bebas diakses tanpa login */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Wajib login */}
        <Route element={<ProtectedRoute />}>
          <Route path="/alumni" element={<Alumni />} />
          <Route path="/prodi" element={<ProdiPage />} />
        </Route>

        {/* Wajib login dan khusus admin */}
        <Route element={<ProtectedRoute adminOnly />}>
          <Route path="/alumni/tambah" element={<FormAlumni />} />
          <Route path="/form-data-alumni" element={<FormAlumni />} />
          <Route path="/alumni/:id/edit" element={<FormAlumni />} />
          <Route path="/prodi/tambah" element={<FormProdi />} />
          <Route path="/prodi/:id/edit" element={<FormProdi />} />
        </Route>

        <Route path="*" element={<p className="kosong">Halaman tidak ditemukan.</p>} />
      </Route>
    </Routes>
  );
}