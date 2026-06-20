import type { Role } from "../types";

export function RoleBadge({ role }: { role: Role }) {
  const isAdmin = role === "admin";
  return (
    <span
      className={`inline-block rounded-full px-2.5 py-1 text-xs font-semibold ${
        isAdmin ? "bg-brand-gold-100 text-brand-gold-700" : "bg-rose-100 text-rose-600"
      }`}
    >
      {isAdmin ? "Administrador" : "Usuario"}
    </span>
  );
}