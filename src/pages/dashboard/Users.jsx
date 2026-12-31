import { useEffect, useState } from 'react';
import { userService } from '../../services/userService';
import { useAuth } from '../../context/useAuth';
import { getApiErrorMessage } from '../../utils/apiError';

export default function Users() {
  const { user: currentUser } = useAuth();
  const [users, setUsers] = useState([]);
  const [roles, setRoles] = useState([]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [newRole, setNewRole] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  useEffect(() => {
    let active = true;
    Promise.all([userService.list(), userService.getRoles()])
      .then(([userList, availableRoles]) => {
        if (!active) return;
        setUsers(userList);
        setRoles(availableRoles);
        setNewRole(availableRoles.includes('KASIR') ? 'KASIR' : availableRoles[0] || '');
      })
      .catch((requestError) => {
        if (active) {
          setError(getApiErrorMessage(requestError, 'Daftar pengguna gagal dimuat.'));
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  async function handleCreate(event) {
    event.preventDefault();
    setSaving(true);
    setError('');
    setNotice('');
    try {
      await userService.create({ name, email, password, role: newRole });
      setName('');
      setEmail('');
      setPassword('');
      setLoading(true);
      const [userList, availableRoles] = await Promise.all([
        userService.list(),
        userService.getRoles(),
      ]);
      setUsers(userList);
      setRoles(availableRoles);
      setNotice('Akun berhasil dibuat.');
    } catch (requestError) {
      setError(getApiErrorMessage(requestError, 'Akun gagal dibuat.'));
    } finally {
      setSaving(false);
      setLoading(false);
    }
  }

  async function handleUpdate(id, payload) {
    setError('');
    setNotice('');
    try {
      const updatedUser = await userService.update(id, payload);
      setUsers((current) => current.map((item) => item.id === id ? updatedUser : item));
      setNotice('Data pengguna berhasil diperbarui.');
    } catch (requestError) {
      setError(getApiErrorMessage(requestError, 'Data pengguna gagal diperbarui.'));
    }
  }

  async function handleDelete(target) {
    if (!window.confirm(`Hapus akun ${target.email}?`)) {
      return;
    }
    setError('');
    setNotice('');
    try {
      await userService.remove(target.id);
      setUsers((current) => current.filter((item) => item.id !== target.id));
      setNotice('Akun berhasil dihapus.');
    } catch (requestError) {
      setError(getApiErrorMessage(requestError, 'Akun gagal dihapus.'));
    }
  }

  return (
    <section className="space-y-5">
      <header>
        <h1 className="text-2xl font-semibold text-slate-800">Pengguna dan role</h1>
        <p className="mt-1 text-sm text-slate-600">Buat akun, perbarui nama atau role, dan kelola akses pengguna.</p>
      </header>

      {error && <p role="alert" className="rounded border border-rose-200 bg-rose-50 p-3 text-sm text-rose-800">{error}</p>}
      {notice && <p role="status" className="rounded border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-800">{notice}</p>}

      <form onSubmit={handleCreate} className="grid gap-3 rounded border border-slate-200 bg-white p-4 shadow-sm sm:grid-cols-2 lg:grid-cols-5">
        <label className="text-sm font-medium text-slate-700">
          Nama
          <input required maxLength={100} value={name} onChange={(event) => setName(event.target.value)} className="mt-1 block w-full rounded border border-slate-300 px-3 py-2 text-sm" />
        </label>
        <label className="text-sm font-medium text-slate-700">
          Email
          <input required type="email" value={email} onChange={(event) => setEmail(event.target.value)} className="mt-1 block w-full rounded border border-slate-300 px-3 py-2 text-sm" />
        </label>
        <label className="text-sm font-medium text-slate-700">
          Kata sandi
          <input required minLength={6} type="password" value={password} onChange={(event) => setPassword(event.target.value)} className="mt-1 block w-full rounded border border-slate-300 px-3 py-2 text-sm" />
        </label>
        <label className="text-sm font-medium text-slate-700">
          Role
          <select required value={newRole} onChange={(event) => setNewRole(event.target.value)} className="mt-1 block w-full rounded border border-slate-300 bg-white px-3 py-2 text-sm">
            {roles.map((role) => <option key={role} value={role}>{role}</option>)}
          </select>
        </label>
        <button type="submit" disabled={saving || loading} className="self-end rounded bg-[#3c8dbc] px-4 py-2 text-sm font-semibold text-white hover:bg-[#367fa9] disabled:opacity-50">
          {saving ? 'Menyimpan...' : 'Tambah pengguna'}
        </button>
      </form>

      <div className="overflow-x-auto rounded border border-slate-200 bg-white shadow-sm">
        {loading ? (
          <p className="p-5 text-sm text-slate-600">Memuat pengguna...</p>
        ) : users.length === 0 ? (
          <p className="p-5 text-sm text-slate-600">Belum ada akun pengguna.</p>
        ) : (
          <table className="w-full min-w-[700px] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-4 py-3 font-semibold">Nama</th>
                <th className="px-4 py-3 font-semibold">Email</th>
                <th className="px-4 py-3 font-semibold">Role</th>
                <th className="px-4 py-3 text-right font-semibold">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {users.map((item) => (
                <UserRow
                  key={item.id}
                  item={item}
                  roles={roles}
                  isCurrentUser={item.id === currentUser.id}
                  onSave={handleUpdate}
                  onDelete={handleDelete}
                  onFieldChange={(id, field, value) => {
                    setUsers((current) => current.map((entry) =>
                      entry.id === id ? { ...entry, [field]: value } : entry,
                    ));
                  }}
                />
              ))}
            </tbody>
          </table>
        )}
      </div>
    </section>
  );
}

function UserRow({ item, roles, isCurrentUser, onSave, onDelete, onFieldChange }) {
  return (
    <tr>
      <td className="px-4 py-3">
        <input aria-label={`Nama ${item.email}`} value={item.name} maxLength={100} onChange={(event) => onFieldChange(item.id, 'name', event.target.value)} className="w-full rounded border border-slate-300 px-2 py-1.5" />
      </td>
      <td className="px-4 py-3 text-slate-600">{item.email}</td>
      <td className="px-4 py-3">
        <select aria-label={`Role ${item.email}`} value={item.role} disabled={isCurrentUser} onChange={(event) => onFieldChange(item.id, 'role', event.target.value)} className="rounded border border-slate-300 bg-white px-2 py-1.5 disabled:bg-slate-100">
          {roles.map((availableRole) => <option key={availableRole} value={availableRole}>{availableRole}</option>)}
        </select>
      </td>
      <td className="px-4 py-3 text-right">
        <div className="inline-flex gap-2">
          <button type="button" onClick={() => onSave(item.id, isCurrentUser ? { name: item.name } : { name: item.name, role: item.role })} className="rounded border border-[#3c8dbc] px-3 py-1.5 text-xs font-semibold text-[#367fa9] hover:bg-sky-50">Simpan</button>
          <button type="button" disabled={isCurrentUser} onClick={() => onDelete(item)} className="rounded border border-rose-300 px-3 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-50 disabled:cursor-not-allowed disabled:opacity-40">Hapus</button>
        </div>
      </td>
    </tr>
  );
}
