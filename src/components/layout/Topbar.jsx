import {
  Bell,
  ChevronDown,
  Menu,
  Search,
} from "lucide-react";

export default function Topbar({
  onMenuClick,
}) {
  return (
    <header className="sticky top-0 z-30 h-[72px] border-b border-gray-200 bg-white/95 backdrop-blur">

      <div className="flex h-full items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">

        {/* =========================================
            LEFT
        ========================================== */}

        <div className="flex min-w-0 items-center gap-3">

          {/* Mobile Menu */}

          <button
            type="button"
            onClick={onMenuClick}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-gray-200 text-gray-600 transition hover:bg-gray-50 lg:hidden"
            aria-label="Open menu"
          >
            <Menu size={20} />
          </button>

          {/* Page Title */}

          <div className="hidden sm:block">

            <p className="text-[10px] font-medium uppercase tracking-wider text-gray-400">
              Finboat CRM
            </p>

            <h1 className="text-lg font-bold text-[#111111]">
              Dashboard
            </h1>

          </div>

          {/* Mobile title */}

          <h1 className="truncate text-base font-bold text-[#111111] sm:hidden">
            Dashboard
          </h1>
        </div>

        {/* =========================================
            RIGHT
        ========================================== */}

        <div className="flex items-center gap-2 sm:gap-4">

          {/* Search */}

          <div className="hidden w-52 items-center gap-2 rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 md:flex xl:w-64">

            <Search
              size={17}
              className="shrink-0 text-gray-400"
            />

            <input
              type="text"
              placeholder="Search..."
              className="w-full bg-transparent text-sm text-gray-700 outline-none placeholder:text-gray-400"
            />

          </div>

          {/* Mobile Search */}

          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-gray-200 text-gray-500 md:hidden"
          >
            <Search size={18} />
          </button>

          {/* Notification */}

          <button
            type="button"
            className="relative flex h-10 w-10 items-center justify-center rounded-lg border border-gray-200 text-gray-500 transition hover:bg-gray-50"
          >
            <Bell size={18} />

            <span className="absolute right-2 top-2 h-2 w-2 rounded-full border-2 border-white bg-[#16A34A]" />
          </button>

          {/* Divider */}

          <div className="hidden h-8 w-px bg-gray-200 sm:block" />

          {/* User */}

          <button
            type="button"
            className="flex items-center gap-2 rounded-lg px-1 py-1 transition hover:bg-gray-50 sm:px-2"
          >

            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#DCFCE7] text-xs font-bold text-[#15803D]">
              AD
            </div>

            <div className="hidden text-left md:block">

              <p className="text-xs font-semibold text-[#111111]">
                Admin User
              </p>

              <p className="text-[10px] text-gray-400">
                Administrator
              </p>

            </div>

            <ChevronDown
              size={15}
              className="hidden text-gray-400 md:block"
            />

          </button>
        </div>
      </div>
    </header>
  );
}