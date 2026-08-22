export default function FormTextarea({
  label,
  name,
  value,
  onChange,
  placeholder = "",
  rows = 4,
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

      <textarea
        id={name}
        name={name}
        value={value ?? ""}
        onChange={onChange}
        placeholder={placeholder}
        rows={rows}
        disabled={disabled}
        className={[
          "min-h-[100px] w-full resize-y rounded-xl border bg-white",
          "px-3.5 py-3 text-sm text-gray-800",
          "outline-none transition",
          "placeholder:text-gray-400",
          "focus:border-[#16A34A]",
          "focus:ring-2 focus:ring-[#16A34A]/10",
          disabled
            ? "cursor-not-allowed bg-gray-50 text-gray-400"
            : "",
          error
            ? "border-red-400"
            : "border-gray-200",
        ].join(" ")}
      />

      {error && (
        <p className="mt-1 text-[11px] font-medium text-red-500">
          {error}
        </p>
      )}

    </div>
  );
}