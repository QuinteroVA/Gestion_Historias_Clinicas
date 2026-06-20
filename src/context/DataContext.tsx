import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import type { Paciente, PacienteFormInput } from "../types";
import { loadFromStorage, saveToStorage } from "../data/storage";
import { SEED_PACIENTES } from "../data/seed";

const PACIENTES_KEY = "hc_pacientes";

interface DataContextValue {
  pacientes: Paciente[];
  addPaciente: (input: PacienteFormInput) => { ok: boolean; error?: string };
  updatePaciente: (numeroHistoria: string, input: PacienteFormInput) => { ok: boolean; error?: string };
  removePaciente: (numeroHistoria: string) => void;
  findPaciente: (numeroHistoria: string) => Paciente | undefined;
}

const DataContext = createContext<DataContextValue | undefined>(undefined);

function todayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

export function DataProvider({ children }: { children: ReactNode }) {
  const [pacientes, setPacientes] = useState<Paciente[]>(() =>
    loadFromStorage(PACIENTES_KEY, SEED_PACIENTES)
  );

  const persist = useCallback((next: Paciente[]) => {
    setPacientes(next);
    saveToStorage(PACIENTES_KEY, next);
  }, []);

  const addPaciente = useCallback(
    (input: PacienteFormInput) => {
      if (!input.numeroHistoria.trim()) {
        return { ok: false, error: "El número de historia clínica es obligatorio." };
      }
      if (pacientes.some((p) => p.numeroHistoria === input.numeroHistoria.trim())) {
        return { ok: false, error: "Ya existe una historia clínica con ese número." };
      }
      const nuevo: Paciente = { ...input, numeroHistoria: input.numeroHistoria.trim(), fechaRegistro: todayIso() };
      persist([nuevo, ...pacientes]);
      return { ok: true };
    },
    [pacientes, persist]
  );

  const updatePaciente = useCallback(
    (numeroHistoria: string, input: PacienteFormInput) => {
      if (!pacientes.some((p) => p.numeroHistoria === numeroHistoria)) {
        return { ok: false, error: "No se encontró la historia clínica a editar." };
      }
      const next = pacientes.map((p) =>
        p.numeroHistoria === numeroHistoria ? { ...p, ...input, numeroHistoria } : p
      );
      persist(next);
      return { ok: true };
    },
    [pacientes, persist]
  );

  const removePaciente = useCallback(
    (numeroHistoria: string) => {
      persist(pacientes.filter((p) => p.numeroHistoria !== numeroHistoria));
    },
    [pacientes, persist]
  );

  const findPaciente = useCallback(
    (numeroHistoria: string) => pacientes.find((p) => p.numeroHistoria === numeroHistoria),
    [pacientes]
  );

  const value = useMemo(
    () => ({ pacientes, addPaciente, updatePaciente, removePaciente, findPaciente }),
    [pacientes, addPaciente, updatePaciente, removePaciente, findPaciente]
  );

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components -- hook intencionalmente junto a su provider
export function useData() {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error("useData debe usarse dentro de DataProvider");
  return ctx;
}