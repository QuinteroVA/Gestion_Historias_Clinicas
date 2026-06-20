import { FileText, X } from "lucide-react";
import type { Paciente } from "../types";
import { formatDateLong } from "../data/format";

function DetailItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg bg-stone-50 px-4 py-3">
      <p className="text-xs font-medium uppercase tracking-wide text-stone-400">{label}</p>
      <p className="mt-0.5 text-sm font-medium text-stone-800">{value || "—"}</p>
    </div>
  );
}

export function PatientDetailCard({ paciente, onClose }: { paciente: Paciente; onClose?: () => void }) {
  const nombreCompleto = `${paciente.nombres} ${paciente.apellidos}`.trim();
  const padre = `${paciente.nombrePadre} ${paciente.apellidoPadre}`.trim();
  const madre = `${paciente.nombreMadre} ${paciente.apellidoMadre}`.trim();

  return (
    <div className="rounded-xl border border-brand-green-200 bg-brand-green-50/40 p-5">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2 text-brand-green-700">
          <FileText size={17} />
          <h3 className="font-semibold">Detalle de Historia Clínica</h3>
        </div>
        {onClose && (
          <button
            onClick={onClose}
            aria-label="Cerrar detalle"
            className="rounded-md p-1 text-stone-400 hover:bg-stone-200/60 hover:text-stone-600"
          >
            <X size={18} />
          </button>
        )}
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <DetailItem label="N° Historia Clínica" value={paciente.numeroHistoria} />
        <DetailItem label="Padre" value={padre} />
        <DetailItem label="Paciente" value={nombreCompleto} />
        <DetailItem label="Madre" value={madre} />
        <DetailItem label="Cédula de Identidad" value={paciente.cedula} />
        <DetailItem label="Fecha de Registro" value={formatDateLong(paciente.fechaRegistro)} />
        <DetailItem label="Fecha de Nacimiento" value={formatDateLong(paciente.fechaNacimiento)} />
      </div>
    </div>
  );
}