import { FileText } from "lucide-react";

export function LogoMark({ size = "md" }: { size?: "md" | "lg" }) {
  const dims = size === "lg" ? "h-16 w-16 rounded-2xl" : "h-9 w-9 rounded-lg";
  const iconSize = size === "lg" ? 30 : 18;
  return (
    <div className={`brand-gradient-diag flex ${dims} shrink-0 items-center justify-center shadow-sm`}>
      <FileText size={iconSize} className="text-white" strokeWidth={2} />
    </div>
  );
}