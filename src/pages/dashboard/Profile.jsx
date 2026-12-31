import { useState } from 'react';
import { useAuth } from '../../context/useAuth';
import { getApiErrorMessage } from '../../utils/apiError';

export default function Profile() {
  const { user, updateProfile } = useAuth();
  const [name, setName] = useState(user.name);
  const [notice, setNotice] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setSaving(true);
    setNotice('');
    setError('');
    try {
      const profile = await updateProfile({ name });
      setName(profile.name);
      setNotice('Profil berhasil diperbarui.');
    } catch (requestError) {
      setError(getApiErrorMessage(requestError, 'Profil gagal diperbarui.'));
    } finally {
      setSaving(false);
    }
  }

  return (
    <section className="space-y-5">
      <header>
        <h1 className="text-2xl font-semibold text-slate-800">Profil pengguna</h1>
        <p className="mt-1 text-sm text-slate-600">Kelola nama dan lihat informasi akun yang sedang digunakan.</p>
      </header>

      <div className="max-w-2xl rounded border border-slate-200 bg-white p-5 shadow-sm">
        <form onSubmit={handleSubmit} className="space-y-4">
          <label className="block text-sm font-medium text-slate-700">
            Nama
            <input
              required
              maxLength={100}
              value={name}
              onChange={(event) => setName(event.target.value)}
              className="mt-1 block w-full rounded border border-slate-300 px-3 py-2 outline-none focus:border-[#3c8dbc] focus:ring-2 focus:ring-[#3c8dbc]/20"
            />
          </label>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <span className="block text-sm font-medium text-slate-700">Email</span>
              <p className="mt-1 rounded bg-slate-50 px-3 py-2 text-sm text-slate-600">{user.email}</p>
            </div>
            <div>
              <span className="block text-sm font-medium text-slate-700">Role</span>
              <p className="mt-1 rounded bg-slate-50 px-3 py-2 text-sm text-slate-600">{user.role}</p>
            </div>
          </div>
          {notice && <p role="status" className="text-sm text-emerald-700">{notice}</p>}
          {error && <p role="alert" className="text-sm text-rose-700">{error}</p>}
          <button
            type="submit"
            disabled={saving || name.trim() === user.name}
            className="rounded bg-[#3c8dbc] px-4 py-2 text-sm font-semibold text-white hover:bg-[#367fa9] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {saving ? 'Menyimpan...' : 'Simpan profil'}
          </button>
        </form>
      </div>
    </section>
  );
}
