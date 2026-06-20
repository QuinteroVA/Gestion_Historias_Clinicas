import { NavLink, useNavigate } from "react-router-dom";
import { LogOut } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { LogoMark } from "./LogoMark";

const linkBase = "text-sm font-medium px-1 py-1 transition-colors";

export function Navbar() {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login", { replace: true });
  }

  if (!currentUser) return null;

  return (
    <header className="sticky top-0 z-20 border-b border-stone-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-2.5">
          <LogoMark />
          <span className="text-lg font-semibold text-stone-900">Historias Clínicas</span>
        </div>

        <nav className="hidden items-center gap-6 md:flex">
          <NavLink
            to="/home"
            className={({ isActive }) =>
              `${linkBase} ${isActive ? "text-brand-green-600" : "text-stone-500 hover:text-stone-800"}`
            }
          >
            Inicio
          </NavLink>
          <NavLink
            to="/ingreso"
            className={({ isActive }) =>
              `${linkBase} ${isActive ? "text-brand-green-600" : "text-stone-500 hover:text-stone-800"}`
            }
          >
            Ingreso de Historia
          </NavLink>
          <NavLink
            to="/consulta"
            className={({ isActive }) =>
              `${linkBase} ${isActive ? "text-brand-green-600" : "text-stone-500 hover:text-stone-800"}`
            }
          >
            Consulta de Pacientes
          </NavLink>
          {currentUser.role === "admin" && (
            <NavLink
              to="/admin"
              className={({ isActive }) =>
                `${linkBase} ${isActive ? "text-brand-green-600" : "text-stone-500 hover:text-stone-800"}`
              }
            >
              Administración
            </NavLink>
          )}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden text-right leading-tight sm:block">
            <p className="text-xs text-stone-400">Usuario</p>
            <p className="text-sm font-medium text-stone-700">{currentUser.username}</p>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-1.5 rounded-lg bg-red-600 px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-red-700"
          >
            <LogOut size={15} />
            <span className="hidden sm:inline">Cerrar sesión</span>
          </button>
        </div>
      </div>

      {/* navegación móvil */}
      <nav className="flex items-center gap-4 overflow-x-auto border-t border-stone-100 px-4 py-2 md:hidden">
        <NavLink
          to="/home"
          className={({ isActive }) =>
            `${linkBase} whitespace-nowrap ${isActive ? "text-brand-green-600" : "text-stone-500"}`
          }
        >
          Inicio
        </NavLink>
        <NavLink
          to="/ingreso"
          className={({ isActive }) =>
            `${linkBase} whitespace-nowrap ${isActive ? "text-brand-green-600" : "text-stone-500"}`
          }
        >
          Ingreso de Historia
        </NavLink>
        <NavLink
          to="/consulta"
          className={({ isActive }) =>
            `${linkBase} whitespace-nowrap ${isActive ? "text-brand-green-600" : "text-stone-500"}`
          }
        >
          Consulta de Pacientes
        </NavLink>
        {currentUser.role === "admin" && (
          <NavLink
            to="/admin"
            className={({ isActive }) =>
              `${linkBase} whitespace-nowrap ${isActive ? "text-brand-green-600" : "text-stone-500"}`
            }
          >
            Administración
          </NavLink>
        )}
      </nav>
    </header>
  );
}