import { useMemo, useState } from "react";
import { ChevronUp, Eye, Search } from "lucide-react";
import { useData } from "../context/DataContext";
import { formatDateLong } from "../data/format";
import { PatientDetailCard } from "../components/PatientDetailCard";

export function ConsultaPacientesPage() {
  const { pacientes } = useData();
  const [query, setQuery] = useState("");
  const [activeQuery, setActiveQuery] = useState("");
  const [expanded, setExpanded] = useState<string | null>(null);

  const results = useMemo(() => {
    const q = activeQuery.trim().toLowerCase();
    if (!q) return pacientes;
    return pacientes.filter((p) => {
      const nombreCompleto = `${p.nombres} ${p.apellidos}`.toLowerCase();
      return (
        p.numeroHistoria.toLowerCase().includes(q) ||
        nombreCompleto.includes(q) ||
        p.cedula.toLowerCase().includes(q)
      );
    });
  }, [pacientes, activeQuery]);

  return (
    <div>
      <h1 className="text-2xl font-semibold text-stone-900">Consulta de Pacientes</h1>
      <p className="mt-1 text-sm text-stone-500">Busca y visualiza las historias clínicas registradas</p>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          setActiveQuery(query);
        }}
        className="mt-6 flex gap-3"
      >
        <div className="relative flex-1">
          <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar por número de historia, nombre, apellido o cédula..."
            className="w-full rounded-lg border border-stone-300 bg-white py-2.5 pl-10 pr-3 text-sm text-stone-800 placeholder:text-stone-400 focus:border-brand-green-500 focus:outline-none focus:ring-2 focus:ring-brand-green-100"
          />
        </div>
        <button
          type="submit"
          className="flex items-center gap-1.5 rounded-lg bg-brand-green-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-green-700"
        >
          <Search size={15} />
          Buscar
        </button>
      </form>

      <div className="mt-6 overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-stone-200 text-xs uppercase tracking-wide text-stone-400">
                <th className="px-5 py-3 font-medium">N° Historia</th>
                <th className="px-5 py-3 font-medium">Paciente</th>
                <th className="px-5 py-3 font-medium">Cédula</th>
                <th className="px-5 py-3 font-medium">Nacimiento</th>
                <th className="px-5 py-3 font-medium">Registro</th>
                <th className="px-5 py-3 text-right font-medium">Ver</th>
              </tr>
            </thead>
            <tbody>
              {results.map((p) => {
                const isOpen = expanded === p.numeroHistoria;
                return (
                  <tr
                    key={p.numeroHistoria}
                    className={`border-b border-stone-100 last:border-0 ${isOpen ? "bg-brand-green-50/40" : ""}`}
                  >
                    <td className="px-5 py-3 font-medium text-brand-green-600">{p.numeroHistoria}</td>
                    <td className="px-5 py-3 text-stone-700">
                      {p.nombres} {p.apellidos}
                    </td>
                    <td className="px-5 py-3 text-stone-600">{p.cedula}</td>
                    <td className="px-5 py-3 text-stone-600">{formatDateLong(p.fechaNacimiento)}</td>
                    <td className="px-5 py-3 text-stone-600">{formatDateLong(p.fechaRegistro)}</td>
                    <td className="px-5 py-3 text-right">
                      <button
                        onClick={() => setExpanded(isOpen ? null : p.numeroHistoria)}
                        className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold text-white transition-colors ${
                          isOpen ? "bg-stone-500 hover:bg-stone-600" : "bg-brand-green-600 hover:bg-brand-green-700"
                        }`}
                      >
                        {isOpen ? <ChevronUp size={13} /> : <Eye size={13} />}
                        {isOpen ? "Ocultar" : "Ver"}
                      </button>
                    </td>
                  </tr>
                );
              })}
              {results.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-5 py-10 text-center text-sm text-stone-400">
                    No se encontraron historias clínicas que coincidan con tu búsqueda.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {expanded && results.some((p) => p.numeroHistoria === expanded) && (
          <div className="border-t border-stone-200 p-5">
            <PatientDetailCard
              paciente={results.find((p) => p.numeroHistoria === expanded)!}
              onClose={() => setExpanded(null)}
            />
          </div>
        )}
      </div>

      <p className="mt-3 text-center text-xs text-stone-400">
        Haz clic en "Ver" para desplegar el detalle completo de una historia clínica
      </p>
    </div>
  );
}