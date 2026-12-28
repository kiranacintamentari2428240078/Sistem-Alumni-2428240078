import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { useApi } from '../useApi.js';
import { api } from '../Api.js';
import ErrorBox from '../components/ErrorBox.jsx';

const awal = {
  nim: '',
  nama: '',
  prodiId: '',
  tahunLulus: '',
  pekerjaan: { pekerjaan: '', perusahaan: '' }, // state bersarang
};

// Validasi sisi klien (mengikuti skema Alumni)
function validasi(f) {
  const e = {};
  const tahunIni = new Date().getFullYear();

  if (!f.nim.trim()) e.nim = 'NIM wajib diisi';
  else if (!/^\d{8,12}$/.test(f.nim.trim())) e.nim = 'NIM harus 8–12 digit angka';

  if (!f.nama.trim()) e.nama = 'Nama wajib diisi';
  if (!f.prodiId) e.prodiId = 'Pilih prodi';

  const th = Number(f.tahunLulus);
  if (!f.tahunLulus) e.tahunLulus = 'Tahun lulus wajib diisi';
  else if (!Number.isInteger(th) || th < 1990 || th > tahunIni)
    e.tahunLulus = `Tahun lulus antara 1990 dan ${tahunIni}`;

  if (!f.pekerjaan.pekerjaan.trim()) e.pekerjaan = 'Pekerjaan wajib diisi';
  if (!f.pekerjaan.perusahaan.trim()) e.perusahaan = 'Perusahaan wajib diisi';
  return e;
}

// ---------- Style kartu (mengikuti tampilan form Register) ----------
const styleForm = {
  display: 'flex',
  flexDirection: 'column',
  gap: 14,
  maxWidth: 520,
  margin: '16px auto',
  padding: 24,
  background: '#16171d',
  border: '1px solid #2e303a',
  borderRadius: 10,
  textAlign: 'left',
  boxSizing: 'border-box',
};

const styleLabel = {
  display: 'flex',
  flexDirection: 'column',
  gap: 8,
  fontSize: '1.1rem',
  color: '#fff',
};

const styleInput = {
  width: '100%',
  boxSizing: 'border-box',
  padding: '14px 12px',
  border: '1px solid #2e303a',
  borderRadius: 8,
  background: '#16171d',
  color: '#fff',
  fontSize: '1rem',
};

const styleTombol = {
  width: '100%',
  padding: '14px 16px',
  border: 'none',
  borderRadius: 8,
  background: '#c084fc',
  color: '#fff',
  fontSize: '1.1rem',
  cursor: 'pointer',
};

const styleSalah = { color: '#ff6b6b', fontSize: '0.85rem' };

export default function FormAlumni() {
  const { id } = useParams(); // ada id = mode edit
  const navigate = useNavigate();
  const { data: prodi } = useApi('/prodi');
  const daftarProdi = prodi ?? [];

  const [form, setForm] = useState(awal);
  const [errors, setErrors] = useState({});
  const [errorServer, setErrorServer] = useState(null);
  const [menyimpan, setMenyimpan] = useState(false);

  // Mode edit: isi form dari data yang sudah ada
  useEffect(() => {
    if (!id) return;
    api(`/alumni/${id}`)
      .then((r) => {
        const a = r?.data ?? r;
        setForm({
          nim: a.nim ?? '',
          nama: a.nama ?? '',
          prodiId: a.prodiId?._id ?? a.prodiId ?? '',
          tahunLulus: String(a.tahunLulus ?? ''),
          pekerjaan: {
            // data lama bisa berupa string, data baru berupa objek
            pekerjaan:
              typeof a.pekerjaan === 'string' ? a.pekerjaan : a.pekerjaan?.pekerjaan ?? '',
            perusahaan: a.pekerjaan?.perusahaan ?? '',
          },
        });
      })
      .catch((err) => setErrorServer(err));
  }, [id]);

  // Mendukung input bersarang: name="pekerjaan.perusahaan" -> form.pekerjaan.perusahaan
  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name.includes('.')) {
      const [induk, anak] = name.split('.');
      setForm((p) => ({ ...p, [induk]: { ...p[induk], [anak]: value } }));
    } else {
      setForm((p) => ({ ...p, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const hasil = validasi(form);
    setErrors(hasil);
    if (Object.keys(hasil).length > 0) return; // berhenti jika ada error

    setMenyimpan(true);
    setErrorServer(null);
    try {
      const payload = { ...form, tahunLulus: Number(form.tahunLulus) };
      if (id) await api(`/alumni/${id}`, { method: 'PUT', body: payload });
      else await api('/alumni', { method: 'POST', body: payload });
      navigate('/alumni');
    } catch (err) {
      setErrorServer(err);
    } finally {
      setMenyimpan(false);
    }
  };

  return (
    <section>
      <div className="judul-halaman">
        <h1>{id ? 'Edit Alumni' : 'Form Data Alumni'}</h1>
      </div>

      <ErrorBox error={errorServer} />

      <form style={styleForm} onSubmit={handleSubmit} noValidate>
        <label style={styleLabel}>NIM
          <input style={styleInput} name="nim" value={form.nim} onChange={handleChange} />
          {errors.nim && <small style={styleSalah}>{errors.nim}</small>}
        </label>

        <label style={styleLabel}>Nama
          <input style={styleInput} name="nama" value={form.nama} onChange={handleChange} />
          {errors.nama && <small style={styleSalah}>{errors.nama}</small>}
        </label>

        <label style={styleLabel}>Prodi
          <select style={styleInput} name="prodiId" value={form.prodiId} onChange={handleChange}>
            <option value="">— pilih prodi —</option>
            {daftarProdi.map((p) => (
              <option key={p._id} value={p._id}>{p.kode} — {p.nama}</option>
            ))}
          </select>
          {errors.prodiId && <small style={styleSalah}>{errors.prodiId}</small>}
        </label>

        <label style={styleLabel}>Tahun Lulus
          <input
            style={styleInput}
            name="tahunLulus"
            type="number"
            value={form.tahunLulus}
            onChange={handleChange}
          />
          {errors.tahunLulus && <small style={styleSalah}>{errors.tahunLulus}</small>}
        </label>

        <label style={styleLabel}>Pekerjaan
          <input
            style={styleInput}
            name="pekerjaan.pekerjaan"
            placeholder="Contoh: System Analis"
            value={form.pekerjaan.pekerjaan}
            onChange={handleChange}
          />
          {errors.pekerjaan && <small style={styleSalah}>{errors.pekerjaan}</small>}
        </label>

        <label style={styleLabel}>Perusahaan
          <input
            style={styleInput}
            name="pekerjaan.perusahaan"
            placeholder="Contoh: PT. ABC"
            value={form.pekerjaan.perusahaan}
            onChange={handleChange}
          />
          {errors.perusahaan && <small style={styleSalah}>{errors.perusahaan}</small>}
        </label>

        <button
          style={{ ...styleTombol, opacity: menyimpan ? 0.6 : 1 }}
          type="submit"
          disabled={menyimpan}
        >
          {menyimpan ? 'Menyimpan…' : 'Simpan'}
        </button>
      </form>
    </section>
  );
}