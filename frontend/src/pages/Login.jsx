import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router';
import { api } from '../Api.js';
import { simpanToken } from '../auth.js';
import ErrorBox from '../components/ErrorBox.jsx';

const styleForm = {
  display: 'flex', flexDirection: 'column', gap: 14, maxWidth: 520,
  margin: '16px auto', padding: 24, background: '#16171d',
  border: '1px solid #2e303a', borderRadius: 10, textAlign: 'left', boxSizing: 'border-box',
};
const styleLabel = { display: 'flex', flexDirection: 'column', gap: 8, fontSize: '1.1rem', color: '#fff' };
const styleInput = {
  width: '100%', boxSizing: 'border-box', padding: '14px 12px',
  border: '1px solid #2e303a', borderRadius: 8, background: '#16171d', color: '#fff', fontSize: '1rem',
};
const styleTombol = {
  width: '100%', padding: '14px 16px', border: 'none', borderRadius: 8,
  background: '#c084fc', color: '#fff', fontSize: '1.1rem', cursor: 'pointer',
};
const styleSalah = { color: '#ff6b6b', fontSize: '0.85rem' };

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const tujuan = location.state?.dari ?? '/alumni';

  const [form, setForm] = useState({ username: '', password: '' });
  const [errors, setErrors] = useState({});
  const [errorServer, setErrorServer] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    const er = {};
    if (!form.username.trim()) er.username = 'Username wajib diisi';
    if (!form.password) er.password = 'Password wajib diisi';
    setErrors(er);
    if (Object.keys(er).length) return;

    setLoading(true);
    setErrorServer(null);
    try {
      const res = await api('/auth/login', { method: 'POST', body: form });
      simpanToken(res.token);
      navigate(tujuan, { replace: true });
    } catch (err) {
      setErrorServer(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section>
      <div className="judul-halaman"><h1>Login</h1></div>
      <ErrorBox error={errorServer} />
      <form style={styleForm} onSubmit={handleSubmit} noValidate>
        <label style={styleLabel}>Username
          <input style={styleInput} name="username" value={form.username} onChange={handleChange} />
          {errors.username && <small style={styleSalah}>{errors.username}</small>}
        </label>
        <label style={styleLabel}>Password
          <input style={styleInput} name="password" type="password" value={form.password} onChange={handleChange} />
          {errors.password && <small style={styleSalah}>{errors.password}</small>}
        </label>
        <button style={{ ...styleTombol, opacity: loading ? 0.6 : 1 }} type="submit" disabled={loading}>
          {loading ? 'Masuk…' : 'Masuk'}
        </button>
      </form>
    </section>
  );
}