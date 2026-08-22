import { ChevronDown } from "lucide-react";

export default function FormSelect({
  label,
  name,
  value,
  onChange,
  options = [],
  placeholder = "Select",
  error,
  required = false,
  disabled = false,
  className = "",
}) {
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

      <div className="relative">

        <select
          id={name}
          name={name}
          value={value ?? ""}
          onChange={onChange}
          disabled={disabled}
          className={[
            "h-11 w-full appearance-none rounded-xl border bg-white",
            "pl-3.5 pr-10 text-sm text-gray-800",
            "outline-none transition",
            "focus:border-[#16A34A]",
            "focus:ring-2 focus:ring-[#16A34A]/10",
            disabled
              ? "cursor-not-allowed bg-gray-50 text-gray-400"
              : "",
            error
              ? "border-red-400"
              : "border-gray-200",
          ].join(" ")}
        >
          <option value="">
            {placeholder}
          </option>

          {options.map((option) => {
            const item =
              typeof option === "string"
                ? {
                    label: option,
                    value: option,
                  }
                : option;

            return (
              <option
                key={item.value}
                value={item.value}
              >
                {item.label}
              </option>
            );
          })}
        </select>

        <ChevronDown
          size={17}
          className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
        />

      </div>

      {error && (
        <p className="mt-1 text-[11px] font-medium text-red-500">
          {error}
        </p>
      )}

    </div>
  );
}