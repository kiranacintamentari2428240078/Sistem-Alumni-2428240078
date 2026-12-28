import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { api } from '../Api.js';
import { isAdmin } from '../auth.js';
import ErrorBox from '../components/ErrorBox.jsx';

export default function Alumni() {
  const [daftar, setDaftar] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const admin = isAdmin();

  useEffect(() => {
    api('/alumni?limit=50')
      .then((res) => setDaftar(res?.data ?? res ?? []))
      .catch(setError)
      .finally(() => setLoading(false));
  }, []);

  const hapus = async (id) => {
    if (!confirm('Hapus data alumni ini?')) return;
    try {
      await api(`/alumni/${id}`, { method: 'DELETE' });
      setDaftar((d) => d.filter((a) => a._id !== id));
    } catch (err) {
      setError(err);
    }
  };

  return (
    <section>
      <div className="judul-halaman">
        <h1>Alumni</h1>
        {admin && <Link to="/form-data-alumni">+ Tambah Alumni</Link>}
      </div>

      <ErrorBox error={error} />
      {loading && <p>Memuat…</p>}

      <table>
        <thead>
          <tr>
            <th>NIM</th>
            <th>Nama</th>
            <th>Prodi</th>
            <th>Tahun Lulus</th>
            <th>Pekerjaan</th>
            <th>Perusahaan</th>
            {admin && <th>Aksi</th>}
          </tr>
        </thead>
        <tbody>
          {daftar.map((a) => (
            <tr key={a._id}>
              <td>{a.nim}</td>
              <td>{a.nama}</td>
              <td>{a.prodiId?.nama ?? '-'}</td>
              <td>{a.tahunLulus}</td>
              <td>{a.pekerjaan?.pekerjaan ?? '-'}</td>
              <td>{a.pekerjaan?.perusahaan ?? '-'}</td>
              {admin && (
                <td>
                  <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                    <Link to={`/alumni/${a._id}/edit`}>Edit</Link>
                    <button onClick={() => hapus(a._id)}>Hapus</button>
                  </div>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}