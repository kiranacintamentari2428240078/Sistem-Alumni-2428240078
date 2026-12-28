export const getToken = () => localStorage.getItem('token');
export const simpanToken = (t) => localStorage.setItem('token', t);
export const logout = () => localStorage.removeItem('token');

export function getUser() {
  const t = getToken();
  if (!t) return null;
  try {
    const b64 = t.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
    const payload = JSON.parse(atob(b64)); // { id, username, role, iat, exp }
    if (payload.exp && payload.exp * 1000 < Date.now()) {
      logout();
      return null;
    }
    return payload;
  } catch {
    logout();
    return null;
  }
}

export const isAdmin = () => getUser()?.role === 'admin';