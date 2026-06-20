import { useState, type SyntheticEvent } from "react";
import { Save, X } from "lucide-react";
import type { Paciente, PacienteFormInput } from "../../types";
import { FormField } from "../FormField";

export function EditPatientModal({
  paciente,
  onSave,
  onClose,
}: {
  paciente: Paciente;
  onSave: (input: PacienteFormInput) => { ok: boolean; error?: string };
  onClose: () => void;
}) {
  const [form, setForm] = useState<PacienteFormInput>({
    numeroHistoria: paciente.numeroHistoria,
    nombres: paciente.nombres,
    apellidos: paciente.apellidos,
    fechaNacimiento: paciente.fechaNacimiento,
    cedula: paciente.cedula,
    nombrePadre: paciente.nombrePadre,
    apellidoPadre: paciente.apellidoPadre,
    nombreMadre: paciente.nombreMadre,
    apellidoMadre: paciente.apellidoMadre,
  });
  const [error, setError] = useState("");

  function update<K extends keyof PacienteFormInput>(key: K, value: PacienteFormInput[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function handleSubmit(e: SyntheticEvent) {
    e.preventDefault();
    const result = onSave(form);
    if (!result.ok) {
      setError(result.error ?? "No se pudo guardar los cambios.");
      return;
    }
    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-900/50 p-4">
      <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-xl sm:p-7">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-stone-900">Editar Historia Clínica</h2>
          <button onClick={onClose} aria-label="Cerrar" className="rounded-md p-1 text-stone-400 hover:bg-stone-100">
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <FormField
            label="Número de Historia Clínica"
            value={form.numeroHistoria}
            disabled
            className="cursor-not-allowed bg-stone-100 text-stone-500"
          />
          <div className="grid gap-4 sm:grid-cols-2">
            <FormField
              label="Nombres"
              required
              value={form.nombres}
              onChange={(e) => update("nombres", e.target.value)}
            />
            <FormField
              label="Apellidos"
              required
              value={form.apellidos}
              onChange={(e) => update("apellidos", e.target.value)}
            />
            <FormField
              label="Fecha de Nacimiento"
              type="date"
              required
              value={form.fechaNacimiento}
              onChange={(e) => update("fechaNacimiento", e.target.value)}
            />
            <FormField
              label="Cédula de Identidad"
              required
              value={form.cedula}
              onChange={(e) => update("cedula", e.target.value)}
            />
            <FormField
              label="Nombre del Padre"
              value={form.nombrePadre}
              onChange={(e) => update("nombrePadre", e.target.value)}
            />
            <FormField
              label="Apellido del Padre"
              value={form.apellidoPadre}
              onChange={(e) => update("apellidoPadre", e.target.value)}
            />
            <FormField
              label="Nombre de la Madre"
              value={form.nombreMadre}
              onChange={(e) => update("nombreMadre", e.target.value)}
            />
            <FormField
              label="Apellido de la Madre"
              value={form.apellidoMadre}
              onChange={(e) => update("apellidoMadre", e.target.value)}
            />
          </div>

          {error && (
            <p role="alert" className="text-sm font-medium text-red-600">
              {error}
            </p>
          )}

          <div className="mt-2 flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-stone-300 px-4 py-2.5 text-sm font-medium text-stone-600 transition-colors hover:bg-stone-50"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="flex items-center gap-1.5 rounded-lg bg-brand-gold-500 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-gold-600"
            >
              <Save size={15} />
              Guardar Cambios
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
