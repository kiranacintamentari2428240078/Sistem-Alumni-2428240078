import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { api } from '../Api.js';

export default function FormProdi() {
  const { id } = useParams(); // ada id = mode edit
  const navigate = useNavigate();
  const [kode, setKode] = useState('');
  const [nama, setNama] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!id) return;
    api(`/prodi/${id}`)
      .then((r) => {
        const p = r?.data ?? r;
        setKode(p.kode ?? '');
        setNama(p.nama ?? '');
      })
      .catch((err) => setError(err.message));
  }, [id]);

  const kirim = async (e) => {
    e.preventDefault();
    setError('');

    if (kode.trim().length < 2) {
      setError('Kode minimal 2 karakter.');
      return;
    }
    if (nama.trim().length < 3) {
      setError('Nama minimal 3 karakter.');
      return;
    }

    try {
      const body = { kode: kode.trim(), nama: nama.trim() };
      if (id) await api(`/prodi/${id}`, { method: 'PUT', body });
      else await api('/prodi', { method: 'POST', body });
      navigate('/prodi');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <section>
      <h1>{id ? 'Edit Prodi' : 'Form Prodi'}</h1>

      <form className="kartu auth" onSubmit={kirim} noValidate>
        <label className="field">
          <span>Kode</span>
          <input value={kode} onChange={(e) => setKode(e.target.value)} />
        </label>

        <label className="field">
          <span>Nama</span>
          <input value={nama} onChange={(e) => setNama(e.target.value)} />
        </label>

        {error && <p className="error">{error}</p>}

        <button className="btn utama" type="submit">Simpan</button>
      </form>
    </section>
  );
}