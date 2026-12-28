import axios from 'axios';

const BASE = import.meta.env.VITE_API_URL || '/api';

export class ApiError extends Error {
  constructor(status, message, detail) {
    super(message);
    this.status = status;
    this.detail = detail;
  }
}

const http = axios.create({ baseURL: BASE });

// Kirim token di setiap request
http.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Token ditolak atau kedaluwarsa: hapus token, kembali ke login
http.interceptors.response.use(
  (res) => res,
  (err) => {
    const url = err.config?.url ?? '';
    if (err.response?.status === 401 && !url.includes('/auth/login')) {
      localStorage.removeItem('token');
      if (location.pathname !== '/login') location.href = '/login';
    }
    return Promise.reject(err);
  }
);

export async function api(path, { method = 'GET', body } = {}) {
  try {
    const res = await http({ url: path, method, data: body });
    return res.status === 204 ? null : res.data;
  } catch (err) {
    if (!err.response) {
      throw new ApiError(0, 'Tidak dapat terhubung ke server. Pastikan backend berjalan.');
    }
    const data = err.response.data;
    throw new ApiError(
      err.response.status,
      data?.message || `Terjadi kesalahan (HTTP ${err.response.status})`,
      data?.detail
    );
  }
}