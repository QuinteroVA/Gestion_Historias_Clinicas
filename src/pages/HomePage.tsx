import { Link } from "react-router-dom";
import { ArrowRight, FilePlus2, Search, Settings } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export function HomePage() {
  const { currentUser } = useAuth();

  return (
    <div className="flex flex-col items-center">
      <div className="max-w-2xl text-center">
        <h1 className="text-3xl font-semibold text-stone-900 sm:text-4xl">
          Historias Clínicas
        </h1>
        <p className="mt-3 text-stone-500">
          Registro, consulta y administración de historias clínicas.
        </p>
      </div>

      <div className="mt-10 grid w-full max-w-3xl gap-5 sm:grid-cols-2">
        <Link
          to="/ingreso"
          className="group rounded-2xl border border-stone-200 bg-white p-6 text-center shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
        >
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand-green-100">
            <FilePlus2 size={24} className="text-brand-green-600" />
          </div>
          <h2 className="mt-4 text-lg font-semibold text-stone-900">Ingreso</h2>
          <p className="mt-2 text-sm leading-relaxed text-stone-500">
            Ingresa la Información completa. Datos del Paciente, Nombre de los padres del paciente.
          </p>
          <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-brand-green-600">
            Ingresar Datos
            <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
          </span>
        </Link>

        <Link
          to="/consulta"
          className="group rounded-2xl border border-stone-200 bg-white p-6 text-center shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
        >
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand-gold-100">
            <Search size={24} className="text-brand-gold-600" />
          </div>
          <h2 className="mt-4 text-lg font-semibold text-stone-900">Consulta</h2>
          <p className="mt-2 text-sm leading-relaxed text-stone-500">
            Busca pacientes por número de historia, nombre, apellido o cédula de identidad.
          </p>
          <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-brand-gold-600">
            Consultar Pacientes
            <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
          </span>
        </Link>
      </div>

      {currentUser?.role === "admin" && (
        <Link
          to="/admin"
          className="group mt-5 flex w-full max-w-3xl items-center gap-4 rounded-2xl border border-stone-200 bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
        >
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-rose-100">
            <Settings size={20} className="text-rose-500" />
          </div>
          <div className="flex-1 text-left">
            <h2 className="font-semibold text-stone-900">Administración</h2>
            <p className="text-sm text-stone-500">Gestiona usuarios y modifica Historias Clínicas</p>
          </div>
          <ArrowRight size={18} className="text-stone-400 transition-transform group-hover:translate-x-0.5" />
        </Link>
      )}
    </div>
  );
}