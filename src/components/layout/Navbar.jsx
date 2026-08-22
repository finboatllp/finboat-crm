import {
  Bell,
  Menu,
  Search,
} from "lucide-react";

import Logo from "../common/Logo";

export default function Navbar({
  onMenuClick,
  title = "Dashboard",
}) {
  return (
    <header
      className="
        sticky
        top-0
        z-30
        h-16
        border-b
        border-gray-200
        bg-white/95
        backdrop-blur
      "
    >
      <div
        className="
          flex
          h-full
          items-center
          justify-between
          gap-3
          px-4
          sm:px-6
          lg:px-8
        "
      >
        {/* Mobile Logo */}
        <div className="flex items-center gap-3 lg:hidden">
          <button
            type="button"
            onClick={onMenuClick}
            className="
              flex
              h-10
              w-10
              shrink-0
              items-center
              justify-center
              rounded-lg
              text-gray-600
              transition
              hover:bg-gray-100
              hover:text-[#16A34A]
            "
            aria-label="Open menu"
          >
            <Menu size={21} />
          </button>

          <Logo showTagline={false} />
        </div>

        {/* Desktop Page Title */}
        <div className="hidden min-w-0 lg:block">
          <h1 className="
            truncate
            text-lg
            font-bold
            text-[#111111]
          ">
            {title}
          </h1>
        </div>

        {/* Right Side */}
        <div className="ml-auto flex items-center gap-2 sm:gap-3">

          {/* Search */}
          <button
            type="button"
            className="
              hidden
              h-10
              items-center
              gap-2
              rounded-lg
              border
              border-gray-200
              bg-gray-50
              px-3
              text-sm
              text-gray-500
              transition
              hover:border-[#16A34A]
              hover:text-[#16A34A]
              md:flex
            "
          >
            <Search size={17} />

            <span>
              Search
            </span>

            <kbd className="
              ml-3
              rounded
              border
              border-gray-200
              bg-white
              px-1.5
              py-0.5
              text-[10px]
              text-gray-400
            ">
              /
            </kbd>
          </button>

          {/* Mobile Search */}
          <button
            type="button"
            className="
              flex
              h-10
              w-10
              items-center
              justify-center
              rounded-lg
              text-gray-500
              transition
              hover:bg-gray-100
              hover:text-[#16A34A]
              md:hidden
            "
            aria-label="Search"
          >
            <Search size={19} />
          </button>

          {/* Notification */}
          <button
            type="button"
            className="
              relative
              flex
              h-10
              w-10
              items-center
              justify-center
              rounded-lg
              text-gray-500
              transition
              hover:bg-gray-100
              hover:text-[#16A34A]
            "
            aria-label="Notifications"
          >
            <Bell size={19} />

            <span
              className="
                absolute
                right-2
                top-2
                h-2
                w-2
                rounded-full
                bg-[#16A34A]
                ring-2
                ring-white
              "
            />
          </button>

          {/* Divider */}
          <div className="
            hidden
            h-8
            w-px
            bg-gray-200
            sm:block
          " />

          {/* User */}
          <button
            type="button"
            className="
              flex
              items-center
              gap-2.5
              rounded-lg
              p-1.5
              transition
              hover:bg-gray-50
            "
          >
            <div className="
              flex
              h-9
              w-9
              shrink-0
              items-center
              justify-center
              rounded-full
              bg-[#DCFCE7]
              text-sm
              font-bold
              text-[#15803D]
            ">
              A
            </div>

            <div className="hidden text-left xl:block">
              <p className="
                text-sm
                font-semibold
                leading-4
                text-[#111111]
              ">
                Admin
              </p>

              <p className="
                mt-1
                text-[11px]
                text-gray-500
              ">
                Administrator
              </p>
            </div>
          </button>
        </div>
      </div>
    </header>
  );
}