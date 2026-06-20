export type Role = "admin" | "usuario";

export interface AppUser {
  username: string;
  password: string;
  role: Role;
}

export interface Paciente {
  numeroHistoria: string;
  nombres: string;
  apellidos: string;
  fechaNacimiento: string; // ISO yyyy-mm-dd
  cedula: string;
  nombrePadre: string;
  apellidoPadre: string;
  nombreMadre: string;
  apellidoMadre: string;
  fechaRegistro: string; // ISO yyyy-mm-dd
}

export type PacienteFormInput = Omit<Paciente, "fechaRegistro">;