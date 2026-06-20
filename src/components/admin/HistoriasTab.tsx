import { useMemo, useState } from "react";
import { Edit, Search, Trash2 } from "lucide-react";
import { useData } from "../../context/DataContext";
import { formatDateShort } from "../../data/format";
import type { Paciente } from "../../types";
import { EditPatientModal } from "./EditPatientModal";

export function HistoriasTab() {
  const { pacientes, updatePaciente, removePaciente } = useData();
  const [query, setQuery] = useState("");
  const [editing, setEditing] = useState<Paciente | null>(null);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return pacientes;
    return pacientes.filter((p) => {
      const nombreCompleto = `${p.nombres} ${p.apellidos}`.toLowerCase();
      return (
        p.numeroHistoria.toLowerCase().includes(q) ||
        nombreCompleto.includes(q) ||
        p.cedula.toLowerCase().includes(q)
      );
    });
  }, [pacientes, query]);

  function handleDelete(p: Paciente) {
    const confirmed = window.confirm(
      `¿Eliminar la historia clínica ${p.numeroHistoria} de ${p.nombres} ${p.apellidos}? Esta acción no se puede deshacer.`
    );
    if (confirmed) removePaciente(p.numeroHistoria);
  }

  return (
    <div>
      <h2 className="text-lg font-semibold text-stone-900">Gestión de Historias Clínicas</h2>

      <div className="relative mt-4">
        <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Buscar historia clínica por N° historia, nombre o cédula..."
          className="w-full rounded-lg border border-stone-300 bg-white py-2.5 pl-10 pr-3 text-sm text-stone-800 placeholder:text-stone-400 focus:border-brand-green-500 focus:outline-none focus:ring-2 focus:ring-brand-green-100"
        />
      </div>

      <div className="mt-5 overflow-hidden rounded-xl border border-stone-200">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-stone-200 text-xs uppercase tracking-wide text-stone-400">
                <th className="px-5 py-3 font-medium">N° Historia</th>
                <th className="px-5 py-3 font-medium">Paciente</th>
                <th className="px-5 py-3 font-medium">Cédula</th>
                <th className="px-5 py-3 font-medium">Nacimiento</th>
                <th className="px-5 py-3 text-right font-medium">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {results.map((p) => (
                <tr key={p.numeroHistoria} className="border-b border-stone-100 last:border-0">
                  <td className="px-5 py-3 font-medium text-brand-green-600">{p.numeroHistoria}</td>
                  <td className="px-5 py-3 text-stone-700">
                    {p.nombres} {p.apellidos}
                  </td>
                  <td className="px-5 py-3 text-stone-600">{p.cedula}</td>
                  <td className="px-5 py-3 text-stone-600">{formatDateShort(p.fechaNacimiento)}</td>
                  <td className="px-5 py-3">
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => setEditing(p)}
                        className="inline-flex items-center gap-1.5 rounded-md bg-brand-gold-500 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-brand-gold-600"
                      >
                        <Edit size={13} />
                        Editar
                      </button>
                      <button
                        onClick={() => handleDelete(p)}
                        className="inline-flex items-center gap-1.5 rounded-md bg-red-600 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-red-700"
                      >
                        <Trash2 size={13} />
                        Eliminar
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {results.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-5 py-10 text-center text-sm text-stone-400">
                    No se encontraron historias clínicas que coincidan con tu búsqueda.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {editing && (
        <EditPatientModal
          paciente={editing}
          onClose={() => setEditing(null)}
          onSave={(input) => updatePaciente(editing.numeroHistoria, input)}
        />
      )}
    </div>
  );
}
