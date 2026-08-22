import {
  Eye,
  MoreHorizontal,
} from "lucide-react";

import StatusBadge from "../../../components/common/StatusBadge";
import EmptyState from "../../../components/common/EmptyState";

export default function CustomerTable({
  customers,
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white">

      {/* Table Header */}

      <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">

        <div>

          <h3 className="text-sm font-bold text-[#111111]">
            Customer List
          </h3>

          <p className="mt-1 text-[11px] text-gray-400">
            All registered customers
          </p>

        </div>

      </div>

      {customers.length === 0 ? (
        <EmptyState
          title="No customers found"
          description="Try changing your search or filter options."
        />
      ) : (
        <div className="overflow-x-auto">

          <table className="w-full min-w-[1000px]">

            <thead>
              <tr className="border-b border-gray-100 bg-gray-50/70">

                <th className="px-5 py-3 text-left text-[10px] font-semibold uppercase tracking-wide text-gray-400">
                  Customer
                </th>

                <th className="px-5 py-3 text-left text-[10px] font-semibold uppercase tracking-wide text-gray-400">
                  Contact
                </th>

                <th className="px-5 py-3 text-left text-[10px] font-semibold uppercase tracking-wide text-gray-400">
                  Loan Type
                </th>

                <th className="px-5 py-3 text-left text-[10px] font-semibold uppercase tracking-wide text-gray-400">
                  Loan Amount
                </th>

                <th className="px-5 py-3 text-left text-[10px] font-semibold uppercase tracking-wide text-gray-400">
                  Assigned To
                </th>

                <th className="px-5 py-3 text-left text-[10px] font-semibold uppercase tracking-wide text-gray-400">
                  Status
                </th>

                <th className="px-5 py-3 text-right text-[10px] font-semibold uppercase tracking-wide text-gray-400">
                  Action
                </th>

              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">

              {customers.map((customer) => (
                <tr
                  key={customer.id}
                  className="transition hover:bg-gray-50/60"
                >

                  {/* Customer */}

                  <td className="px-5 py-4">

                    <div className="flex items-center gap-3">

                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F0FDF4] text-[10px] font-bold text-[#15803D]">
                        {getInitials(customer.name)}
                      </div>

                      <div>

                        <p className="text-xs font-semibold text-[#111111]">
                          {customer.name}
                        </p>

                        <p className="mt-0.5 text-[10px] text-gray-400">
                          {customer.id}
                        </p>

                      </div>

                    </div>

                  </td>

                  {/* Contact */}

                  <td className="px-5 py-4">

                    <p className="text-xs text-gray-600">
                      {customer.phone}
                    </p>

                    <p className="mt-0.5 text-[10px] text-gray-400">
                      {customer.email}
                    </p>

                  </td>

                  {/* Loan */}

                  <td className="px-5 py-4">

                    <p className="text-xs font-medium text-gray-700">
                      {customer.loanType}
                    </p>

                  </td>

                  {/* Amount */}

                  <td className="px-5 py-4">

                    <p className="text-xs font-semibold text-[#111111]">
                      {customer.amount}
                    </p>

                  </td>

                  {/* Assigned */}

                  <td className="px-5 py-4">

                    <p className="text-xs text-gray-600">
                      {customer.assignedTo}
                    </p>

                  </td>

                  {/* Status */}

                  <td className="px-5 py-4">
                    <StatusBadge
                      status={customer.status}
                    />
                  </td>

                  {/* Action */}

                  <td className="px-5 py-4">

                    <div className="flex justify-end gap-1">

                      <button
                        type="button"
                        className="flex h-8 w-8 items-center justify-center rounded-lg text-gray-400 hover:bg-[#F0FDF4] hover:text-[#16A34A]"
                        title="View Customer"
                      >
                        <Eye size={16} />
                      </button>

                      <button
                        type="button"
                        className="flex h-8 w-8 items-center justify-center rounded-lg text-gray-400 hover:bg-gray-100 hover:text-gray-700"
                        title="More"
                      >
                        <MoreHorizontal size={16} />
                      </button>

                    </div>

                  </td>

                </tr>
              ))}

            </tbody>

          </table>

        </div>
      )}

      {/* Footer */}

      {customers.length > 0 && (
        <div className="flex flex-col gap-3 border-t border-gray-100 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">

          <p className="text-[11px] text-gray-400">
            Showing 1–{customers.length} of{" "}
            {customers.length} customers
          </p>

          <div className="flex items-center gap-1">

            <button
              disabled
              className="rounded-lg border border-gray-200 px-3 py-1.5 text-[11px] text-gray-400"
            >
              Previous
            </button>

            <button
              className="rounded-lg bg-[#16A34A] px-3 py-1.5 text-[11px] font-semibold text-white"
            >
              1
            </button>

            <button
              className="rounded-lg border border-gray-200 px-3 py-1.5 text-[11px] text-gray-600 hover:bg-gray-50"
            >
              2
            </button>

            <button
              className="rounded-lg border border-gray-200 px-3 py-1.5 text-[11px] text-gray-600 hover:bg-gray-50"
            >
              Next
            </button>

          </div>

        </div>
      )}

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