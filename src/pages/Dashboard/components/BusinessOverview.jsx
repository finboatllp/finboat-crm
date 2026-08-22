import {
  ArrowUpRight,
  TrendingUp,
} from "lucide-react";

const monthlyData = [
  { month: "Jan", value: 55 },
  { month: "Feb", value: 62 },
  { month: "Mar", value: 58 },
  { month: "Apr", value: 70 },
  { month: "May", value: 67 },
  { month: "Jun", value: 76 },
  { month: "Jul", value: 72 },
  { month: "Aug", value: 84 },
  { month: "Sep", value: 79 },
  { month: "Oct", value: 90 },
  { month: "Nov", value: 86 },
  { month: "Dec", value: 96 },
];

export default function BusinessOverview() {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-6">

      {/* Header */}

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

        <div>

          <h3 className="text-base font-bold text-[#111111]">
            Business Overview
          </h3>

          <p className="mt-1 text-xs text-gray-400">
            Monthly business performance
          </p>

        </div>

        <button
          type="button"
          className="flex w-fit items-center gap-1 text-xs font-semibold text-[#16A34A] hover:text-[#15803D]"
        >
          View Report
          <ArrowUpRight size={14} />
        </button>

      </div>

      {/* Summary */}

      <div className="mt-5 flex items-center gap-3">

        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#F0FDF4] text-[#16A34A]">
          <TrendingUp size={17} />
        </div>

        <div>

          <p className="text-xl font-bold text-[#111111]">
            ₹8.6 Cr
          </p>

          <p className="text-[11px] text-[#16A34A]">
            +14.8% compared to last month
          </p>

        </div>

      </div>

      {/* Chart */}

      <div className="mt-7 flex h-56 items-end gap-1.5 sm:gap-3">

        {monthlyData.map((item) => (
          <div
            key={item.month}
            className="group flex h-full flex-1 flex-col justify-end"
          >

            <div
              className="w-full rounded-t-md bg-[#DCFCE7] transition-all duration-200 group-hover:bg-[#16A34A]"
              style={{
                height: `${item.value}%`,
              }}
            />

          </div>
        ))}

      </div>

      {/* Months */}

      <div className="mt-3 flex justify-between text-[9px] text-gray-400 sm:text-[10px]">

        {monthlyData.map((item) => (
          <span key={item.month}>
            {item.month}
          </span>
        ))}

      </div>

    </div>
  );
}