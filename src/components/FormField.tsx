import type { InputHTMLAttributes, ReactNode } from "react";

interface FormFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  icon?: ReactNode;
  required?: boolean;
}

export function FormField({ label, icon, required, id, className, ...inputProps }: FormFieldProps) {
  const inputId = id ?? label.toLowerCase().replace(/\s+/g, "-");
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={inputId} className="text-sm font-medium text-stone-700">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <div className="relative">
        {icon && (
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-stone-400">
            {icon}
          </span>
        )}
        <input
          id={inputId}
          required={required}
          className={`w-full rounded-lg border border-stone-300 bg-white py-2.5 text-sm text-stone-800 placeholder:text-stone-400 transition-colors focus:border-brand-green-500 focus:outline-none focus:ring-2 focus:ring-brand-green-100 ${
            icon ? "pl-10 pr-3" : "px-3"
          } ${className ?? ""}`}
          {...inputProps}
        />
      </div>
    </div>
  );
}