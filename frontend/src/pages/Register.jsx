import { useState } from 'react';
import { useNavigate } from 'react-router';
import { api } from '../Api.js';

export default function Register() {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [konfirmasiPassword, setKonfirmasiPassword] = useState('');
  const [error, setError] = useState('');
  const [pesan, setPesan] = useState('');

  const kirim = async (e) => {
    e.preventDefault();
    setError('');
    setPesan('');

    if (username.trim().length < 3) {
      setError('Username minimal 3 karakter.');
      return;
    }

    if (password.length < 8) {
      setError('Password minimal 8 karakter.');
      return;
    }

    if (password !== konfirmasiPassword) {
      setError('Konfirmasi password tidak sama.');
      return;
    }

    try {
      await api('/auth/register', {
        method: 'POST',
        body: { username: username.trim(), password },
      });
      setPesan('register berhasil. silakan login.');
      setTimeout(() => navigate('/login'), 1500);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <section>
      <h1>Form Register</h1>

      <form className="kartu auth" onSubmit={kirim} noValidate>
        <label className="field">
          <span>Username</span>
          <input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            minLength={3}
          />
        </label>

        <label className="field">
          <span>Password</span>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={8}
          />
        </label>

        <label className="field">
          <span>Konfirmasi Password</span>
          <input
            type="password"
            value={konfirmasiPassword}
            onChange={(e) => setKonfirmasiPassword(e.target.value)}
            required
          />
        </label>

        {error && <p className="error">{error}</p>}
        {pesan && <p>{pesan}</p>}

        <button className="btn utama" type="submit">
          Daftar
        </button>
      </form>
    </section>
  );
}