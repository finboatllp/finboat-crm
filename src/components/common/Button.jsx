export default function Button({
  children,
  type = "button",
  variant = "primary",
  size = "md",
  icon: Icon,
  onClick,
  disabled = false,
  className = "",
}) {
  const variants = {
    primary:
      "bg-[#16A34A] text-white hover:bg-[#15803D]",

    secondary:
      "border border-gray-200 bg-white text-gray-700 hover:bg-gray-50",

    danger:
      "bg-red-50 text-red-600 hover:bg-red-100",

    ghost:
      "text-gray-600 hover:bg-gray-100",
  };

  const sizes = {
    sm: "px-3 py-2 text-xs",
    md: "px-4 py-2.5 text-sm",
    lg: "px-5 py-3 text-sm",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={[
        "inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition",
        variants[variant],
        sizes[size],
        disabled
          ? "cursor-not-allowed opacity-50"
          : "",
        className,
      ].join(" ")}
    >
      {Icon && <Icon size={17} />}

      {children}
    </button>
  );
}