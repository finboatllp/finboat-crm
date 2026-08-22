import {
  Check,
  ChevronDown,
} from "lucide-react";
import { useState } from "react";

const STATUS_OPTIONS = [
  {
    value: "New",
    label: "New",
    dot: "bg-blue-500",
  },
  {
    value: "Contacted",
    label: "Contacted",
    dot: "bg-yellow-500",
  },
  {
    value: "Qualified",
    label: "Qualified",
    dot: "bg-green-500",
  },
  {
    value: "Documents Pending",
    label: "Documents Pending",
    dot: "bg-orange-500",
  },
  {
    value: "Approved",
    label: "Approved",
    dot: "bg-emerald-600",
  },
  {
    value: "Rejected",
    label: "Rejected",
    dot: "bg-red-500",
  },
  {
    value: "Converted",
    label: "Converted",
    dot: "bg-purple-500",
  },
];

export default function StatusDropdown({
  value,
  onChange,
  disabled = false,
}) {
  const [open, setOpen] = useState(false);

  const currentStatus =
    STATUS_OPTIONS.find(
      (status) => status.value === value
    ) || STATUS_OPTIONS[0];

  const handleSelect = (status) => {
    setOpen(false);

    if (status.value !== value) {
      onChange?.(status.value);
    }
  };

  return (
    <div className="relative inline-block">

      {/* CURRENT STATUS */}

      <button
        type="button"
        disabled={disabled}
        onClick={() => setOpen((previous) => !previous)}
        className="
          inline-flex
          h-9
          min-w-[150px]
          items-center
          justify-between
          gap-3
          rounded-xl
          border
          border-gray-200
          bg-white
          px-3
          text-xs
          font-semibold
          text-gray-700
          shadow-sm
          transition
          hover:border-gray-300
          disabled:cursor-not-allowed
          disabled:opacity-50
        "
      >

        <span className="flex items-center gap-2">

          <span
            className={`
              h-2
              w-2
              rounded-full
              ${currentStatus.dot}
            `}
          />

          {currentStatus.label}

        </span>

        <ChevronDown
          size={15}
          className={`
            text-gray-400
            transition
            ${open ? "rotate-180" : ""}
          `}
        />

      </button>

      {/* DROPDOWN */}

      {open && (
        <>
          {/* Mobile / outside click */}

          <button
            type="button"
            aria-label="Close status dropdown"
            className="
              fixed
              inset-0
              z-40
              cursor-default
            "
            onClick={() => setOpen(false)}
          />

          <div
            className="
              absolute
              right-0
              z-50
              mt-2
              w-56
              overflow-hidden
              rounded-xl
              border
              border-gray-200
              bg-white
              p-1.5
              shadow-xl
            "
          >

            {STATUS_OPTIONS.map((status) => {
              const isActive =
                status.value === value;

              return (
                <button
                  key={status.value}
                  type="button"
                  onClick={() =>
                    handleSelect(status)
                  }
                  className="
                    flex
                    w-full
                    items-center
                    justify-between
                    rounded-lg
                    px-3
                    py-2.5
                    text-left
                    text-xs
                    font-medium
                    text-gray-600
                    transition
                    hover:bg-gray-50
                  "
                >

                  <span className="flex items-center gap-2">

                    <span
                      className={`
                        h-2
                        w-2
                        rounded-full
                        ${status.dot}
                      `}
                    />

                    {status.label}

                  </span>

                  {isActive && (
                    <Check
                      size={15}
                      className="text-[#16A34A]"
                    />
                  )}

                </button>
              );
            })}

          </div>
        </>
      )}

    </div>
  );
}