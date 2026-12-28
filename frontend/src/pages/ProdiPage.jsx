import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { api } from '../Api.js';
import { isAdmin } from '../auth.js';
import ErrorBox from '../components/ErrorBox.jsx';

export default function ProdiPage() {
  const [daftar, setDaftar] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const admin = isAdmin();

  useEffect(() => {
    api('/prodi')
      .then((res) => setDaftar(res?.data ?? res ?? []))
      .catch(setError)
      .finally(() => setLoading(false));
  }, []);

  const hapus = async (id) => {
    if (!confirm('Hapus prodi ini?')) return;
    try {
      await api(`/prodi/${id}`, { method: 'DELETE' });
      setDaftar((d) => d.filter((p) => p._id !== id));
    } catch (err) {
      setError(err);
    }
  };

  return (
    <section>
      <div className="judul-halaman">
        <h1>Program Studi</h1>
        {admin && <Link to="/prodi/tambah">+ Tambah Prodi</Link>}
      </div>

      <ErrorBox error={error} />
      {loading && <p>Memuat…</p>}

      <table>
        <thead>
          <tr>
            <th>Kode</th>
            <th>Nama</th>
            {admin && <th>Aksi</th>}
          </tr>
        </thead>
        <tbody>
          {daftar.map((p) => (
            <tr key={p._id}>
              <td><b>{p.kode}</b></td>
              <td>{p.nama}</td>
              {admin && (
                <td>
                  <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                    <Link to={`/prodi/${p._id}/edit`}>Edit</Link>
                    <button onClick={() => hapus(p._id)}>Hapus</button>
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