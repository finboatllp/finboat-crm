import {
  BarChart3,
  Bell,
  BriefcaseBusiness,
  Building2,
  CalendarDays,
  ChevronDown,
  ClipboardList,
  CreditCard,
  FileText,
  LayoutDashboard,
  Settings,
  ShieldCheck,
  Users,
  UserRound,
  Wallet,
} from "lucide-react";

import { NavLink } from "react-router-dom";

const menuItems = [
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
];

const businessItems = [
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
    label: "Expenses",
    icon: BriefcaseBusiness,
    path: "/expenses",
  },
  {
    label: "Reports",
    icon: BarChart3,
    path: "/reports",
  },
];

export default function Sidebar() {
  return (
    // <aside className="hidden h-screen w-[260px] shrink-0 border-r border-gray-200 bg-white lg:flex lg:flex-col">
        <aside className="fixed inset-y-0 left-0 z-40 hidden h-screen w-[260px] shrink-0 border-r border-gray-200 bg-white lg:flex lg:flex-col">
      {/* =========================================
          LOGO
      ========================================== */}

      <div className="flex h-[76px] items-center border-b border-gray-100 px-6">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#16A34A]">
            <span className="text-lg font-bold text-white">
              F
            </span>
          </div>

          <div>
            <p className="text-base font-bold leading-none text-[#111111]">
              Finboat
            </p>

            <p className="mt-1 text-[9px] font-medium uppercase tracking-wider text-gray-400">
              Financial Intelligence
            </p>
          </div>
        </div>
      </div>

      {/* =========================================
          NAVIGATION
      ========================================== */}

      <div className="flex-1 overflow-y-auto px-4 py-5">

        {/* Main */}

        <p className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-wider text-gray-400">
          Main Menu
        </p>

        <nav className="space-y-1">
          {menuItems.map((item) => (
            <SidebarLink
              key={item.path}
              item={item}
            />
          ))}
        </nav>

        {/* Business */}

        <p className="mb-2 mt-7 px-3 text-[10px] font-semibold uppercase tracking-wider text-gray-400">
          Business
        </p>

        <nav className="space-y-1">
          {businessItems.map((item) => (
            <SidebarLink
              key={item.path}
              item={item}
            />
          ))}
        </nav>

        {/* Administration */}

        <p className="mb-2 mt-7 px-3 text-[10px] font-semibold uppercase tracking-wider text-gray-400">
          Administration
        </p>

        <nav className="space-y-1">

          <SidebarLink
            item={{
              label: "Branches",
              icon: Building2,
              path: "/branches",
            }}
          />

          <SidebarLink
            item={{
              label: "Documents",
              icon: FileText,
              path: "/documents",
            }}
          />

          <SidebarLink
            item={{
              label: "Notifications",
              icon: Bell,
              path: "/notifications",
            }}
          />

          <SidebarLink
            item={{
              label: "Settings",
              icon: Settings,
              path: "/settings",
            }}
          />

        </nav>
      </div>

      {/* =========================================
          USER
      ========================================== */}

      <div className="border-t border-gray-100 p-4">

        <div className="flex items-center gap-3 rounded-xl bg-gray-50 p-3">

          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#DCFCE7] text-sm font-bold text-[#15803D]">
            AD
          </div>

          <div className="min-w-0 flex-1">

            <p className="truncate text-xs font-semibold text-[#111111]">
              Admin User
            </p>

            <p className="truncate text-[10px] text-gray-400">
              Administrator
            </p>

          </div>

          <ChevronDown
            size={15}
            className="text-gray-400"
          />

        </div>
      </div>
    </aside>
  );
}


// ======================================================
// SIDEBAR LINK
// ======================================================

function SidebarLink({ item }) {
  const Icon = item.icon;

  return (
    <NavLink
      to={item.path}
      className={({ isActive }) =>
        [
          "group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all",
          isActive
            ? "bg-[#16A34A] text-white shadow-sm"
            : "text-gray-600 hover:bg-[#F0FDF4] hover:text-[#15803D]",
        ].join(" ")
      }
    >
      {({ isActive }) => (
        <>
          <Icon
            size={18}
            strokeWidth={isActive ? 2.2 : 1.8}
          />

          <span className="truncate">
            {item.label}
          </span>
        </>
      )}
    </NavLink>
  );
}