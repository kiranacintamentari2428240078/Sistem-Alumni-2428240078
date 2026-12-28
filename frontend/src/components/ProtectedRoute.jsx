import { Navigate, Outlet, useLocation } from 'react-router';
import { getUser } from '../auth.js';

export default function ProtectedRoute({ adminOnly = false }) {
  const user = getUser();
  const location = useLocation();

  if (!user) return <Navigate to="/login" replace state={{ dari: location.pathname }} />;
  if (adminOnly && user.role !== 'admin') return <Navigate to="/alumni" replace />;
  return <Outlet />;
}