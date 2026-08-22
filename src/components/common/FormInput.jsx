import { forwardRef } from "react";

const FormInput = forwardRef(function FormInput(
  {
    label,
    name,
    type = "text",
    placeholder = "",
    value,
    onChange,
    error,
    required = false,
    disabled = false,
    className = "",
    ...props
  },
  ref
) {
  return (
    <div className={`w-full min-w-0 ${className}`}>

      {label && (
        <label
          htmlFor={name}
          className="mb-1.5 block text-xs font-semibold text-gray-700"
        >
          {label}

          {required && (
            <span className="ml-1 text-red-500">*</span>
          )}
        </label>
      )}

      <input
        ref={ref}
        id={name}
        name={name}
        type={type}
        value={value ?? ""}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        className={[
          "h-11 w-full rounded-xl border bg-white px-3.5 text-sm text-gray-800",
          "outline-none transition",
          "placeholder:text-gray-400",
          "focus:border-[#16A34A]",
          "focus:ring-2 focus:ring-[#16A34A]/10",
          disabled
            ? "cursor-not-allowed bg-gray-50 text-gray-400"
            : "",
          error
            ? "border-red-400 focus:border-red-500 focus:ring-red-500/10"
            : "border-gray-200",
        ].join(" ")}
        {...props}
      />

      {error && (
        <p className="mt-1 text-[11px] font-medium text-red-500">
          {error}
        </p>
      )}

    </div>
  );
});

export default FormInput;