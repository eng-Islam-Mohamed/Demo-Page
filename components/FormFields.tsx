import { cn } from "@/lib/utils";

type BaseFieldProps = {
  label: string;
  id: string;
  disabled?: boolean;
  className?: string;
};

type InputFieldProps = BaseFieldProps &
  React.InputHTMLAttributes<HTMLInputElement>;

type TextAreaFieldProps = BaseFieldProps &
  React.TextareaHTMLAttributes<HTMLTextAreaElement>;

type SelectFieldProps = BaseFieldProps &
  React.SelectHTMLAttributes<HTMLSelectElement> & {
    options: readonly string[];
  };

const controlClass =
  "focus-ring premium-input mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-950 shadow-sm transition placeholder:text-slate-400 disabled:bg-slate-50 disabled:text-slate-500";

export function InputField({ label, id, className, ...props }: InputFieldProps) {
  return (
    <label className={cn("block", className)} htmlFor={id}>
      <span className="text-sm font-semibold text-slate-700">{label}</span>
      <input id={id} className={controlClass} {...props} />
    </label>
  );
}

export function TextAreaField({
  label,
  id,
  className,
  ...props
}: TextAreaFieldProps) {
  return (
    <label className={cn("block", className)} htmlFor={id}>
      <span className="text-sm font-semibold text-slate-700">{label}</span>
      <textarea id={id} className={cn(controlClass, "min-h-32 resize-y")} {...props} />
    </label>
  );
}

export function SelectField({
  label,
  id,
  options,
  className,
  ...props
}: SelectFieldProps) {
  return (
    <label className={cn("block", className)} htmlFor={id}>
      <span className="text-sm font-semibold text-slate-700">{label}</span>
      <select id={id} className={controlClass} {...props}>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}
