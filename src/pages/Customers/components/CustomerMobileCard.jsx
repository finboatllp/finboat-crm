import {
  ChevronRight,
  Phone,
} from "lucide-react";

import StatusBadge from "../../../components/common/StatusBadge";

export default function CustomerMobileCard({
  customer,
}) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-4">

      {/* Top */}

      <div className="flex items-start gap-3">

        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F0FDF4] text-xs font-bold text-[#15803D]">
          {getInitials(customer.name)}
        </div>

        <div className="min-w-0 flex-1">

          <div className="flex items-start justify-between gap-2">

            <div>

              <h3 className="truncate text-sm font-semibold text-[#111111]">
                {customer.name}
              </h3>

              <p className="mt-0.5 text-[10px] text-gray-400">
                {customer.id}
              </p>

            </div>

            <StatusBadge
              status={customer.status}
            />

          </div>

        </div>

      </div>

      {/* Details */}

      <div className="mt-4 grid grid-cols-2 gap-3 border-t border-gray-100 pt-4">

        <div>

          <p className="text-[10px] text-gray-400">
            Loan Type
          </p>

          <p className="mt-1 text-xs font-medium text-gray-700">
            {customer.loanType}
          </p>

        </div>

        <div>

          <p className="text-[10px] text-gray-400">
            Loan Amount
          </p>

          <p className="mt-1 text-xs font-semibold text-[#111111]">
            {customer.amount}
          </p>

        </div>

        <div>

          <p className="text-[10px] text-gray-400">
            Assigned To
          </p>

          <p className="mt-1 text-xs text-gray-600">
            {customer.assignedTo}
          </p>

        </div>

        <div>

          <p className="text-[10px] text-gray-400">
            Joined
          </p>

          <p className="mt-1 text-xs text-gray-600">
            {customer.joined}
          </p>

        </div>

      </div>

      {/* Footer */}

      <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-3">

        <a
          href={`tel:${customer.phone}`}
          className="flex items-center gap-1.5 text-xs font-medium text-[#16A34A]"
        >
          <Phone size={14} />

          Call
        </a>

        <button
          type="button"
          className="flex items-center gap-1 text-xs font-semibold text-gray-600"
        >
          View Details

          <ChevronRight size={15} />
        </button>

      </div>

    </div>
  );
}

function getInitials(name) {
  return name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}