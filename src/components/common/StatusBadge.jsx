export default function StatusBadge({ status }) {
  const styles = {
    New: "bg-blue-50 text-blue-600",
    Contacted: "bg-yellow-50 text-yellow-700",
    Qualified: "bg-green-50 text-green-700",
    "Follow Up": "bg-purple-50 text-purple-600",
    Converted: "bg-emerald-50 text-emerald-700",
    Lost: "bg-red-50 text-red-600",
  };

  const dotStyles = {
    New: "bg-blue-500",
    Contacted: "bg-yellow-500",
    Qualified: "bg-green-500",
    "Follow Up": "bg-purple-500",
    Converted: "bg-emerald-500",
    Lost: "bg-red-500",
  };

  const currentStyle =
    styles[status] || "bg-gray-100 text-gray-600";

  const currentDot =
    dotStyles[status] || "bg-gray-400";

  return (
    <span
      className={`
        inline-flex
        items-center
        gap-2
        rounded-full
        px-3
        py-1.5
        text-xs
        font-bold
        whitespace-nowrap
        ${currentStyle}
      `}
    >
      <span
        className={`
          h-1.5
          w-1.5
          rounded-full
          ${currentDot}
        `}
      />

      {status || "Unknown"}
    </span>
  );
}