import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";

export default function Input({
  label,
  name,
  type = "text",
  value = "",
  onChange,
  placeholder = "",
  required = false,
  error = "",
  disabled = false,
  helperText = "",
  className = "",
  ...props
}) {
  const [showPassword, setShowPassword] = useState(false);

  const inputType =
    type === "password"
      ? showPassword
        ? "text"
        : "password"
      : type;

  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={name}
          className="mb-2 block text-sm font-medium text-[#111111]"
        >
          {label}

          {required && (
            <span className="ml-1 text-red-500">*</span>
          )}
        </label>
      )}

      <div className="relative">
        <input
          id={name}
          name={name}
          type={inputType}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          className={`
            h-11
            w-full
            rounded-lg
            border
            bg-white
            px-3.5
            text-sm
            text-[#111111]
            outline-none
            transition-all
            placeholder:text-gray-400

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

            ${type === "password" ? "pr-11" : ""}
            ${className}
          `}
          {...props}
        />

        {type === "password" && (
          <button
            type="button"
            onClick={() =>
              setShowPassword((prev) => !prev)
            }
            className="
              absolute
              right-3
              top-1/2
              -translate-y-1/2
              text-gray-400
              transition
              hover:text-[#16A34A]
            "
            aria-label={
              showPassword
                ? "Hide password"
                : "Show password"
            }
          >
            {showPassword ? (
              <EyeOff size={18} />
            ) : (
              <Eye size={18} />
            )}
          </button>
        )}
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