import {
  CheckCircle2,
  Clock3,
  FileClock,
  XCircle,
} from "lucide-react";

const statuses = [
  {
    label: "Approved",
    count: 684,
    percentage: "53%",
    icon: CheckCircle2,
    className: "text-[#16A34A] bg-[#F0FDF4]",
  },
  {
    label: "Pending",
    count: 286,
    percentage: "22%",
    icon: Clock3,
    className: "text-amber-600 bg-amber-50",
  },
  {
    label: "Under Review",
    count: 214,
    percentage: "17%",
    icon: FileClock,
    className: "text-blue-600 bg-blue-50",
  },
  {
    label: "Rejected",
    count: 100,
    percentage: "8%",
    icon: XCircle,
    className: "text-red-500 bg-red-50",
  },
];

export default function LoanStatusCard() {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-6">

      <div>

        <h3 className="text-base font-bold text-[#111111]">
          Loan Applications
        </h3>

        <p className="mt-1 text-xs text-gray-400">
          Current application status
        </p>

      </div>

      {/* Total */}

      <div className="mt-5 rounded-xl bg-[#F7F8F7] p-4">

        <p className="text-xs text-gray-500">
          Total Applications
        </p>

        <p className="mt-1 text-2xl font-bold text-[#111111]">
          1,284
        </p>

      </div>

      {/* Status */}

      <div className="mt-5 space-y-4">

        {statuses.map((status) => {
          const Icon = status.icon;

          return (
            <div
              key={status.label}
              className="flex items-center gap-3"
            >

              <div
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${status.className}`}
              >
                <Icon size={16} />
              </div>

              <div className="min-w-0 flex-1">

                <div className="flex items-center justify-between gap-2">

                  <p className="truncate text-xs font-medium text-gray-600">
                    {status.label}
                  </p>

                  <p className="text-xs font-semibold text-[#111111]">
                    {status.count}
                  </p>

                </div>

                <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-gray-100">

                  <div
                    className="h-full rounded-full bg-[#16A34A]"
                    style={{
                      width: status.percentage,
                    }}
                  />

                </div>

              </div>

            </div>
          );
        })}

      </div>
    </div>
  );
}