import {
  X,
  LayoutDashboard,
  Users,
  UserRound,
  ClipboardList,
  CreditCard,
  Wallet,
  BarChart3,
  Settings,
  Building2,
  FileText,
  CalendarDays,
  Bell,
} from "lucide-react";

import { NavLink } from "react-router-dom";

const items = [
  {
    label: "Dashboard",
    icon: LayoutDashboard,
    path: "/dashboard",
  },
  {
    label: "Customers",
    icon: Users,
    path: "/customers",
  },
  {
    label: "Leads",
    icon: UserRound,
    path: "/leads",
  },
  {
    label: "Loan Applications",
    icon: ClipboardList,
    path: "/loan-applications",
  },
  {
    label: "Loans",
    icon: CreditCard,
    path: "/loans",
  },
  {
    label: "Employees",
    icon: Users,
    path: "/employees",
  },
  {
    label: "Attendance",
    icon: CalendarDays,
    path: "/attendance",
  },
  {
    label: "Payouts",
    icon: Wallet,
    path: "/payouts",
  },
  {
    label: "Reports",
    icon: BarChart3,
    path: "/reports",
  },
  {
    label: "Branches",
    icon: Building2,
    path: "/branches",
  },
  {
    label: "Documents",
    icon: FileText,
    path: "/documents",
  },
  {
    label: "Notifications",
    icon: Bell,
    path: "/notifications",
  },
  {
    label: "Settings",
    icon: Settings,
    path: "/settings",
  },
];

export default function MobileSidebar({
  open,
  onClose,
}) {
  return (
    <>
      {/* Overlay */}

      {open && (
        <button
          type="button"
          aria-label="Close menu"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
        />
      )}

      {/* Sidebar */}

      <aside
        className={[
          "fixed inset-y-0 left-0 z-50 w-[280px] max-w-[85vw] bg-white shadow-2xl transition-transform duration-300 lg:hidden",
          open
            ? "translate-x-0"
            : "-translate-x-full",
        ].join(" ")}
      >

        {/* Header */}

        <div className="flex h-[72px] items-center justify-between border-b border-gray-100 px-5">

          <div className="flex items-center gap-3">

            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#16A34A]">
              <span className="text-lg font-bold text-white">
                F
              </span>
            </div>

            <div>

              <p className="font-bold text-[#111111]">
                Finboat
              </p>

              <p className="text-[8px] uppercase tracking-wider text-gray-400">
                CRM
              </p>

            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-lg text-gray-500 hover:bg-gray-100"
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation */}

        <nav className="h-[calc(100%-72px)] overflow-y-auto px-4 py-5">

          <p className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-wider text-gray-400">
            Main Menu
          </p>

          <div className="space-y-1">

            {items.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={onClose}
                  className={({ isActive }) =>
                    [
                      "flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium",
                      isActive
                        ? "bg-[#16A34A] text-white"
                        : "text-gray-600 hover:bg-[#F0FDF4] hover:text-[#15803D]",
                    ].join(" ")
                  }
                >
                  <Icon size={18} />

                  <span>
                    {item.label}
                  </span>
                </NavLink>
              );
            })}

          </div>
        </nav>
      </aside>
    </>
  );
}