import { useState, type SyntheticEvent } from "react";
import { useNavigate } from "react-router-dom";
import { BadgeCheck, CheckCircle2, IdCard, Mars, Save, User, Venus } from "lucide-react";
import { useData } from "../context/DataContext";
import { FormField } from "../components/FormField";
import type { PacienteFormInput } from "../types";

const emptyForm: PacienteFormInput = {
  numeroHistoria: "",
  nombres: "",
  apellidos: "",
  fechaNacimiento: "",
  cedula: "",
  nombrePadre: "",
  apellidoPadre: "",
  nombreMadre: "",
  apellidoMadre: "",
};

export function IngresoHistoriaPage() {
  const { addPaciente } = useData();
  const navigate = useNavigate();
  const [form, setForm] = useState<PacienteFormInput>(emptyForm);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  function update<K extends keyof PacienteFormInput>(key: K, value: PacienteFormInput[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function handleSubmit(e: SyntheticEvent) {
    e.preventDefault();
    const result = addPaciente(form);
    if (!result.ok) {
      setError(result.error ?? "No se pudo registrar la historia clínica.");
      setSuccess("");
      return;
    }
    setError("");
    setSuccess(`Historia clínica ${form.numeroHistoria} registrada correctamente.`);
    setForm(emptyForm);
    setTimeout(() => navigate("/consulta"), 900);
  }

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="text-2xl font-semibold text-stone-900">Ingreso de Historia Clínica</h1>
      <p className="mt-1 text-sm text-stone-500">Complete todos los campos para registrar un nuevo paciente</p>

      <form onSubmit={handleSubmit} className="mt-6 rounded-2xl border border-stone-200 bg-white p-6 shadow-sm sm:p-7">
        <FormField
          label="Número de Historia Clínica"
          icon={<IdCard size={16} />}
          required
          placeholder="Ej: HC-2024-001"
          value={form.numeroHistoria}
          onChange={(e) => update("numeroHistoria", e.target.value)}
        />

        <div className="my-6 border-t border-stone-100" />

        <div className="mb-4 flex items-center gap-2 text-brand-green-700">
          <User size={17} />
          <h2 className="font-semibold">Datos del Paciente</h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <FormField
            label="Nombres"
            required
            placeholder="Nombres del paciente"
            value={form.nombres}
            onChange={(e) => update("nombres", e.target.value)}
          />
          <FormField
            label="Apellidos"
            required
            placeholder="Apellidos del paciente"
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
            placeholder="Número de cédula"
            value={form.cedula}
            onChange={(e) => update("cedula", e.target.value)}
          />
        </div>

        <div className="my-6 border-t border-stone-100" />

        <div className="mb-4 flex items-center gap-2 text-brand-gold-700">
          <Mars size={17} />
          <h2 className="font-semibold">Datos del Padre</h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <FormField
            label="Nombre del Padre"
            placeholder="Nombre del padre"
            value={form.nombrePadre}
            onChange={(e) => update("nombrePadre", e.target.value)}
          />
          <FormField
            label="Apellido del Padre"
            placeholder="Apellido del padre"
            value={form.apellidoPadre}
            onChange={(e) => update("apellidoPadre", e.target.value)}
          />
        </div>

        <div className="my-6 border-t border-stone-100" />

        <div className="mb-4 flex items-center gap-2 text-rose-600">
          <Venus size={17} />
          <h2 className="font-semibold">Datos de la Madre</h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <FormField
            label="Nombre de la Madre"
            placeholder="Nombre de la madre"
            value={form.nombreMadre}
            onChange={(e) => update("nombreMadre", e.target.value)}
          />
          <FormField
            label="Apellido de la Madre"
            placeholder="Apellido de la madre"
            value={form.apellidoMadre}
            onChange={(e) => update("apellidoMadre", e.target.value)}
          />
        </div>

        {error && (
          <p role="alert" className="mt-5 flex items-center gap-1.5 text-sm font-medium text-red-600">
            <BadgeCheck size={15} className="rotate-180" />
            {error}
          </p>
        )}
        {success && (
          <p className="mt-5 flex items-center gap-1.5 text-sm font-medium text-brand-green-600">
            <CheckCircle2 size={15} />
            {success}
          </p>
        )}

        <button
          type="submit"
          className="brand-gradient mt-6 flex w-full items-center justify-center gap-2 rounded-lg py-2.5 text-sm font-semibold text-white shadow-sm transition-opacity hover:opacity-90"
        >
          <Save size={16} />
          Registrar Historia Clínica
        </button>
      </form>
    </div>
  );
}