import { useState } from "react";
import { FileCog, Lock, Users } from "lucide-react";
import { UsersTab } from "../components/admin/UsersTab";
import { CredentialsTab } from "../components/admin/CredentialsTab";
import { HistoriasTab } from "../components/admin/HistoriasTab";

type Tab = "usuarios" | "credenciales" | "historias";

const TABS: { id: Tab; label: string; icon: typeof Users }[] = [
  { id: "usuarios", label: "Gestión de Usuarios", icon: Users },
  { id: "credenciales", label: "Cambiar Credenciales", icon: Lock },
  { id: "historias", label: "Historias Clínicas", icon: FileCog },
];

export function AdminPage() {
  const [tab, setTab] = useState<Tab>("usuarios");

  return (
    <div>
      <h1 className="text-2xl font-semibold text-stone-900">Panel de Administración</h1>
      <p className="mt-1 text-sm text-stone-500">Gestión de usuarios y mantenimiento de historias clínicas</p>

      <div className="mt-6 rounded-2xl border border-stone-200 bg-white p-2 shadow-sm">
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
          {TABS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              className={`flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                tab === id ? "bg-brand-green-600 text-white shadow-sm" : "text-stone-500 hover:bg-stone-50"
              }`}
            >
              <Icon size={15} />
              {label}
            </button>
          ))}
        </div>

        <div className="mt-2 border-t border-stone-100 p-4 sm:p-5">
          {tab === "usuarios" && <UsersTab />}
          {tab === "credenciales" && <CredentialsTab />}
          {tab === "historias" && <HistoriasTab />}
        </div>
      </div>
    </div>
  );
}