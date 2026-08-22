export default function DashboardStatCard({
  title,
  value,
  change,
  icon: Icon,
  subtitle,
}) {
  return (
    <div className="group rounded-2xl border border-gray-200 bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#BBF7D0] hover:shadow-md sm:p-6">

      {/* Top */}

      <div className="flex items-start justify-between gap-3">

        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F0FDF4] text-[#16A34A] transition group-hover:bg-[#16A34A] group-hover:text-white">
          <Icon size={20} strokeWidth={2} />
        </div>

        {change && (
          <span className="rounded-full bg-[#F0FDF4] px-2.5 py-1 text-[10px] font-semibold text-[#15803D]">
            {change}
          </span>
        )}

      </div>

      {/* Value */}

      <div className="mt-5">

        <p className="text-xs font-medium text-gray-500">
          {title}
        </p>

        <h3 className="mt-1 text-2xl font-bold tracking-tight text-[#111111] sm:text-[28px]">
          {value}
        </h3>

        {subtitle && (
          <p className="mt-1 text-[11px] text-gray-400">
            {subtitle}
          </p>
        )}

      </div>
    </div>
  );
}