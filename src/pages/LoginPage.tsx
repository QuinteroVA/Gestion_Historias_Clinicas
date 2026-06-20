import { useState, type SyntheticEvent } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { LogIn, Lock, User, Info } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { LogoMark } from "../components/LogoMark";

export function LoginPage() {
  const { currentUser, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  if (currentUser) {
    const redirectTo = (location.state as { from?: string } | null)?.from ?? "/home";
    return <Navigate to={redirectTo} replace />;
  }

  function handleSubmit(e: SyntheticEvent) {
    e.preventDefault();
    const ok = login(username.trim(), password);
    if (!ok) {
      setError("Usuario o contraseña incorrectos.");
      return;
    }
    setError("");
    navigate("/home", { replace: true });
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-cream-50 px-4 py-10">
      <div className="w-full max-w-md">
        <div className="mb-7 flex flex-col items-center text-center">
          <LogoMark size="lg" />
          <h1 className="mt-4 text-2xl font-semibold text-stone-900">Historias Clínicas</h1>
          <p className="mt-1 text-sm text-stone-500">Ingresa tus credenciales para continuar</p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm sm:p-7"
        >
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="usuario" className="text-sm font-medium text-stone-700">
                Usuario
              </label>
              <div className="relative">
                <User size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
                <input
                  id="usuario"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Ingresa tu usuario"
                  autoComplete="username"
                  className="w-full rounded-lg border border-stone-300 bg-white py-2.5 pl-10 pr-3 text-sm text-stone-800 placeholder:text-stone-400 transition-colors focus:border-brand-green-500 focus:outline-none focus:ring-2 focus:ring-brand-green-100"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="password" className="text-sm font-medium text-stone-700">
                Contraseña
              </label>
              <div className="relative">
                <Lock size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Ingresa tu contraseña"
                  autoComplete="current-password"
                  className="w-full rounded-lg border border-stone-300 bg-white py-2.5 pl-10 pr-3 text-sm text-stone-800 placeholder:text-stone-400 transition-colors focus:border-brand-green-500 focus:outline-none focus:ring-2 focus:ring-brand-green-100"
                />
              </div>
            </div>

            {error && (
              <p role="alert" className="text-sm font-medium text-red-600">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="brand-gradient flex items-center justify-center gap-2 rounded-lg py-2.5 text-sm font-semibold text-white shadow-sm transition-opacity hover:opacity-90"
            >
              <LogIn size={16} />
              Iniciar Sesión
            </button>
          </div>

          <div className="my-5 border-t border-stone-100" />

          <div className="flex gap-2.5 rounded-lg bg-brand-green-50 p-3.5">
            <Info size={18} className="mt-0.5 shrink-0 text-brand-green-600" />
            <div className="text-sm leading-relaxed text-brand-green-800">
              <p className="font-semibold">Acceso inicial</p>
              <p>
                Usuario: <span className="font-medium">admin</span>
              </p>
              <p>
                Contraseña: <span className="font-medium">admin</span>
              </p>
            </div>
          </div>
        </form>

        <p className="mt-6 text-center text-sm text-stone-400">Historias Clínicas</p>
      </div>
    </div>
  );
}