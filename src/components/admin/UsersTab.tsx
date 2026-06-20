import { useState, type SyntheticEvent } from "react";
import { Trash2, UserPlus } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { RoleBadge } from "../RoleBadge";

export function UsersTab() {
  const { users, addUser, removeUser } = useAuth();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function handleAdd(e: SyntheticEvent) {
    e.preventDefault();
    const result = addUser(username, password);
    if (!result.ok) {
      setError(result.error ?? "No se pudo agregar el usuario.");
      return;
    }
    setError("");
    setUsername("");
    setPassword("");
  }

  return (
    <div>
      <h2 className="text-lg font-semibold text-stone-900">Gestión de Usuarios</h2>

      <form
        onSubmit={handleAdd}
        className="mt-4 rounded-xl bg-brand-green-50/60 p-4 sm:flex sm:items-end sm:gap-3 sm:p-5"
      >
        <div className="flex-1">
          <label htmlFor="new-username" className="mb-1.5 block text-sm font-medium text-stone-700">
            Agregar Nuevo Usuario
          </label>
          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              id="new-username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Nombre de usuario"
              className="flex-1 rounded-lg border border-stone-300 bg-white px-3 py-2.5 text-sm text-stone-800 placeholder:text-stone-400 focus:border-brand-green-500 focus:outline-none focus:ring-2 focus:ring-brand-green-100"
            />
            <input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              type="password"
              placeholder="Contraseña"
              className="flex-1 rounded-lg border border-stone-300 bg-white px-3 py-2.5 text-sm text-stone-800 placeholder:text-stone-400 focus:border-brand-green-500 focus:outline-none focus:ring-2 focus:ring-brand-green-100"
            />
            <button
              type="submit"
              className="flex items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-brand-green-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-green-700"
            >
              <UserPlus size={15} />
              Agregar
            </button>
          </div>
        </div>
      </form>
      {error && (
        <p role="alert" className="mt-2 text-sm font-medium text-red-600">
          {error}
        </p>
      )}

      <div className="mt-5 overflow-hidden rounded-xl border border-stone-200">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-stone-200 text-xs uppercase tracking-wide text-stone-400">
              <th className="px-5 py-3 font-medium">Usuario</th>
              <th className="px-5 py-3 font-medium">Rol</th>
              <th className="px-5 py-3 text-right font-medium">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.username} className="border-b border-stone-100 last:border-0">
                <td className="px-5 py-3 font-medium text-stone-800">{u.username}</td>
                <td className="px-5 py-3">
                  <RoleBadge role={u.role} />
                </td>
                <td className="px-5 py-3 text-right">
                  {u.role !== "admin" && (
                    <button
                      onClick={() => removeUser(u.username)}
                      className="inline-flex items-center gap-1.5 rounded-md bg-red-600 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-red-700"
                    >
                      <Trash2 size={13} />
                      Eliminar
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
