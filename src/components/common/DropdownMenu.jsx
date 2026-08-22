import { useEffect, useRef, useState } from "react";
import { MoreHorizontal } from "lucide-react";

export default function DropdownMenu({
  items = [],
  align = "right",
}) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target)
      ) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener(
        "mousedown",
        handleOutsideClick
      );
    };
  }, []);

  const handleItemClick = (item) => {
    if (item.disabled) return;

    if (item.onClick) {
      item.onClick();
    }

    setOpen(false);
  };

  return (
    <div
      ref={menuRef}
      className="relative"
    >

      {/* Trigger */}

      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="
          flex
          h-8
          w-8
          items-center
          justify-center
          rounded-lg
          text-gray-400
          transition
          hover:bg-gray-100
          hover:text-gray-700
        "
        aria-label="More options"
        aria-expanded={open}
      >
        <MoreHorizontal size={18} />
      </button>

      {/* Dropdown */}

      {open && (
        <div
          className={`
            absolute
            top-full
            z-50
            mt-2
            w-48
            overflow-hidden
            rounded-xl
            border
            border-gray-200
            bg-white
            p-1
            shadow-lg
            ${align === "left" ? "left-0" : "right-0"}
          `}
        >

          {items.map((item, index) => {

            const Icon = item.icon;

            return (
              <button
                key={item.label || index}
                type="button"
                disabled={item.disabled}
                onClick={() => handleItemClick(item)}
                className={`
                  flex
                  w-full
                  items-center
                  gap-3
                  rounded-lg
                  px-3
                  py-2.5
                  text-left
                  text-sm
                  font-medium
                  transition
                  ${
                    item.danger
                      ? "text-red-600 hover:bg-red-50"
                      : "text-gray-600 hover:bg-gray-50 hover:text-[#16A34A]"
                  }
                  ${
                    item.disabled
                      ? "cursor-not-allowed opacity-50"
                      : ""
                  }
                `}
              >

                {Icon && (
                  <Icon
                    size={16}
                    className="shrink-0"
                  />
                )}

                <span>
                  {item.label}
                </span>

              </button>
            );
          })}

        </div>
      )}

    </div>
  );
}