import { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, LogIn } from 'lucide-react';
import { useAuth } from '../context/useAuth';
import { getApiErrorMessage } from '../utils/apiError';

export default function Login() {
  const [mode, setMode] = useState('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { login, register, user } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const destination = location.state?.from?.pathname || '/dashboard';

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setMessage('');
    setSubmitting(true);
    try {
      if (mode === 'register') {
        await register({ name, email, password });
        setMode('login');
        setPassword('');
        setMessage('Akun berhasil dibuat. Silakan masuk dengan akun baru.');
      } else {
        await login(email, password);
        navigate(destination, { replace: true });
      }
    } catch (requestError) {
      setError(getApiErrorMessage(requestError, 'Permintaan gagal diproses.'));
    } finally {
      setSubmitting(false);
    }
  }

  const isRegister = mode === 'register';

  if (user) {
    return <Navigate to={destination} replace />;
  }

  return (
    <main className="min-h-screen bg-[#ecf0f5] px-4 py-8 sm:py-12">
      <div className="mx-auto max-w-md">
        <Link to="/" className="mb-5 inline-flex items-center gap-2 text-sm text-slate-600 hover:text-[#367fa9]">
          <ArrowLeft className="h-4 w-4" />
          Kembali ke halaman depan
        </Link>

        <section className="overflow-hidden rounded border border-slate-200 bg-white shadow-sm">
          <div className="bg-[#3c8dbc] px-6 py-5 text-white">
            <p className="text-xs font-semibold uppercase tracking-wide text-white/80">SPPGIndonesia</p>
            <h1 className="mt-1 text-xl font-semibold">{isRegister ? 'Buat akun' : 'Masuk ke sistem'}</h1>
            <p className="mt-1 text-sm text-white/90">
              {isRegister ? 'Daftar untuk mulai menggunakan sistem.' : 'Gunakan akun yang terdaftar untuk melanjutkan.'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 p-6">
            {isRegister && (
              <label className="block text-sm font-medium text-slate-700">
                Nama
                <input
                  autoComplete="name"
                  required
                  maxLength={100}
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  className="mt-1 block w-full rounded border border-slate-300 px-3 py-2 text-sm outline-none focus:border-[#3c8dbc] focus:ring-2 focus:ring-[#3c8dbc]/20"
                />
              </label>
            )}
            <label className="block text-sm font-medium text-slate-700">
              Email
              <input
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="mt-1 block w-full rounded border border-slate-300 px-3 py-2 text-sm outline-none focus:border-[#3c8dbc] focus:ring-2 focus:ring-[#3c8dbc]/20"
              />
            </label>
            <label className="block text-sm font-medium text-slate-700">
              Kata sandi
              <input
                type="password"
                autoComplete={isRegister ? 'new-password' : 'current-password'}
                required
                minLength={6}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="mt-1 block w-full rounded border border-slate-300 px-3 py-2 text-sm outline-none focus:border-[#3c8dbc] focus:ring-2 focus:ring-[#3c8dbc]/20"
              />
            </label>

            {isRegister && (
              <p className="text-xs leading-relaxed text-slate-500">
                Akun baru mendapat role Kasir. Pengaturan role hanya dapat dilakukan admin.
              </p>
            )}
            {message && <p role="status" className="rounded border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-800">{message}</p>}
            {error && <p role="alert" className="rounded border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-800">{error}</p>}

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex w-full items-center justify-center gap-2 rounded bg-[#3c8dbc] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#367fa9] disabled:cursor-not-allowed disabled:opacity-60"
            >
              <LogIn className="h-4 w-4" />
              {submitting ? 'Memproses...' : isRegister ? 'Daftar' : 'Masuk'}
            </button>
          </form>

          <div className="border-t border-slate-200 px-6 py-4 text-center text-sm text-slate-600">
            {isRegister ? 'Sudah punya akun?' : 'Belum punya akun?'}{' '}
            <button
              type="button"
              onClick={() => {
                setMode(isRegister ? 'login' : 'register');
                setError('');
                setMessage('');
              }}
              className="font-semibold text-[#367fa9] hover:underline"
            >
              {isRegister ? 'Masuk' : 'Daftar'}
            </button>
          </div>
        </section>
      </div>
    </main>
  );
}
