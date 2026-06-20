import { useState, type SyntheticEvent } from "react";
import { Save } from "lucide-react";
import { useAuth } from "../../context/AuthContext";

export function CredentialsTab() {
  const { updateAdminCredentials } = useAuth();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  function handleSubmit(e: SyntheticEvent) {
    e.preventDefault();
    const result = updateAdminCredentials(username, password);
    if (!result.ok) {
      setError(result.error ?? "No se pudo actualizar las credenciales.");
      setSuccess("");
      return;
    }
    setError("");
    setSuccess("Credenciales actualizadas correctamente.");
    setUsername("");
    setPassword("");
  }

  return (
    <div>
      <h2 className="text-lg font-semibold text-stone-900">Cambiar Credenciales de Administrador</h2>

      <form onSubmit={handleSubmit} className="mt-4 flex max-w-sm flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="new-admin-username" className="text-sm font-medium text-stone-700">
            Nuevo Nombre de Usuario
          </label>
          <input
            id="new-admin-username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Ingrese nuevo usuario"
            className="rounded-lg border border-stone-300 bg-white px-3 py-2.5 text-sm text-stone-800 placeholder:text-stone-400 focus:border-brand-green-500 focus:outline-none focus:ring-2 focus:ring-brand-green-100"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="new-admin-password" className="text-sm font-medium text-stone-700">
            Nueva Contraseña
          </label>
          <input
            id="new-admin-password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Ingrese nueva contraseña"
            className="rounded-lg border border-stone-300 bg-white px-3 py-2.5 text-sm text-stone-800 placeholder:text-stone-400 focus:border-brand-green-500 focus:outline-none focus:ring-2 focus:ring-brand-green-100"
          />
        </div>

        {error && (
          <p role="alert" className="text-sm font-medium text-red-600">
            {error}
          </p>
        )}
        {success && <p className="text-sm font-medium text-brand-green-600">{success}</p>}

        <button
          type="submit"
          className="flex items-center justify-center gap-1.5 rounded-lg bg-brand-green-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-green-700"
        >
          <Save size={15} />
          Actualizar Credenciales
        </button>
      </form>
    </div>
  );
}
