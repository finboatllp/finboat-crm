const applications = [
  {
    initials: "RS",
    name: "Rahul Sharma",
    type: "Personal Loan",
    amount: "₹4,50,000",
    status: "Approved",
  },
  {
    initials: "PS",
    name: "Priya Singh",
    type: "Business Loan",
    amount: "₹12,00,000",
    status: "Pending",
  },
  {
    initials: "AK",
    name: "Amit Kumar",
    type: "Home Loan",
    amount: "₹28,00,000",
    status: "Under Review",
  },
  {
    initials: "NV",
    name: "Neha Verma",
    type: "Personal Loan",
    amount: "₹6,00,000",
    status: "Approved",
  },
];

const statusStyles = {
  Approved: "bg-[#DCFCE7] text-[#15803D]",
  Pending: "bg-amber-50 text-amber-600",
  "Under Review": "bg-blue-50 text-blue-600",
};

export default function RecentApplications() {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-6">

      <div className="flex items-center justify-between">

        <div>

          <h3 className="text-base font-bold text-[#111111]">
            Recent Applications
          </h3>

          <p className="mt-1 text-xs text-gray-400">
            Latest loan applications
          </p>

        </div>

        <button
          type="button"
          className="text-xs font-semibold text-[#16A34A]"
        >
          View All
        </button>

      </div>

      <div className="mt-5 divide-y divide-gray-100">

        {applications.map((application) => (
          <div
            key={application.name}
            className="flex items-center gap-3 py-4 first:pt-0 last:pb-0"
          >

            {/* Avatar */}

            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F0FDF4] text-[10px] font-bold text-[#15803D]">
              {application.initials}
            </div>

            {/* Customer */}

            <div className="min-w-0 flex-1">

              <p className="truncate text-xs font-semibold text-[#111111]">
                {application.name}
              </p>

              <p className="mt-0.5 truncate text-[10px] text-gray-400">
                {application.type}
              </p>

            </div>

            {/* Amount + Status */}

            <div className="shrink-0 text-right">

              <p className="text-xs font-semibold text-[#111111]">
                {application.amount}
              </p>

              <span
                className={`mt-1 inline-block rounded-full px-2 py-0.5 text-[9px] font-semibold ${
                  statusStyles[application.status]
                }`}
              >
                {application.status}
              </span>

            </div>

          </div>
        ))}

      </div>
    </div>
  );
}