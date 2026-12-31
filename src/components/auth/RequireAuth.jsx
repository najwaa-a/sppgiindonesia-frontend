import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/useAuth';

export function RequireAuth() {
  const { user, status, error, verifySession } = useAuth();
  const location = useLocation();

  if (status === 'loading') {
    return (
      <main className="min-h-screen bg-[#ecf0f5] grid place-items-center px-4">
        <p className="text-sm text-slate-600">Memeriksa sesi...</p>
      </main>
    );
  }

  if (status === 'error') {
    return (
      <main className="min-h-screen bg-[#ecf0f5] grid place-items-center px-4">
        <section className="max-w-md rounded border border-slate-200 bg-white p-6 text-center shadow-sm">
          <h1 className="text-lg font-semibold text-slate-800">Sesi belum dapat diverifikasi</h1>
          <p className="mt-2 text-sm text-slate-600">{error}</p>
          <button
            type="button"
            onClick={verifySession}
            className="mt-4 rounded bg-[#3c8dbc] px-4 py-2 text-sm font-medium text-white hover:bg-[#367fa9]"
          >
            Coba lagi
          </button>
        </section>
      </main>
    );
  }

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <Outlet />;
}

export function RequireRole({ roles }) {
  const { user } = useAuth();
  if (!roles.includes(user?.role)) {
    return <Navigate to="/dashboard" replace />;
  }
  return <Outlet />;
}
