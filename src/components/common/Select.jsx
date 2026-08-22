import { ChevronDown } from "lucide-react";

export default function Select({
  label,
  name,
  value = "",
  onChange,
  options = [],
  placeholder = "Select an option",
  required = false,
  error = "",
  disabled = false,
  helperText = "",
  className = "",
}) {
  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={name}
          className="
            mb-2
            block
            text-sm
            font-medium
            text-[#111111]
          "
        >
          {label}

          {required && (
            <span className="ml-1 text-red-500">
              *
            </span>
          )}
        </label>
      )}

      <div className="relative">
        <select
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          disabled={disabled}
          className={`
            h-11
            w-full
            appearance-none
            rounded-lg
            border
            bg-white
            px-3.5
            pr-10
            text-sm
            text-[#111111]
            outline-none
            transition-all

            focus:border-[#16A34A]
            focus:ring-4
            focus:ring-[#16A34A]/10

            disabled:cursor-not-allowed
            disabled:bg-gray-100
            disabled:text-gray-500

            ${
              error
                ? "border-red-500 focus:border-red-500 focus:ring-red-100"
                : "border-gray-300"
            }

            ${className}
          `}
        >
          <option value="">
            {placeholder}
          </option>

          {options.map((option) => (
            <option
              key={option.value}
              value={option.value}
            >
              {option.label}
            </option>
          ))}
        </select>

        <ChevronDown
          size={18}
          className="
            pointer-events-none
            absolute
            right-3
            top-1/2
            -translate-y-1/2
            text-gray-400
          "
        />
      </div>

      {error ? (
        <p className="mt-1.5 text-xs text-red-500">
          {error}
        </p>
      ) : helperText ? (
        <p className="mt-1.5 text-xs text-gray-500">
          {helperText}
        </p>
      ) : null}
    </div>
  );
}