import { AlertTriangle, Loader2, X } from "lucide-react";

export default function ConfirmModal({
  open,
  title = "Are you sure?",
  message = "This action cannot be undone.",
  confirmText = "Delete",
  cancelText = "Cancel",
  onConfirm,
  onCancel,
  loading = false,
  danger = true,
}) {
  if (!open) {
    return null;
  }

  return (
    <div
      className="
        fixed
        inset-0
        z-[100]
        flex
        items-center
        justify-center
        bg-black/40
        p-4
        backdrop-blur-[2px]
      "
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !loading) {
          onCancel();
        }
      }}
    >
      <div
        className="
          w-full
          max-w-md
          overflow-hidden
          rounded-2xl
          border
          border-gray-200
          bg-white
          shadow-2xl
        "
      >

        {/* HEADER */}

        <div className="flex items-start justify-between p-5 sm:p-6">

          <div className="flex min-w-0 items-start gap-3">

            <div
              className={`
                flex
                h-11
                w-11
                shrink-0
                items-center
                justify-center
                rounded-xl
                ${
                  danger
                    ? "bg-red-50 text-red-600"
                    : "bg-[#F0FDF4] text-[#16A34A]"
                }
              `}
            >
              <AlertTriangle size={21} />
            </div>

            <div className="min-w-0">

              <h2 className="text-base font-bold text-gray-900 sm:text-lg">
                {title}
              </h2>

              <p className="mt-1 text-sm leading-5 text-gray-500">
                {message}
              </p>

            </div>

          </div>

          <button
            type="button"
            onClick={onCancel}
            disabled={loading}
            className="
              ml-3
              flex
              h-8
              w-8
              shrink-0
              items-center
              justify-center
              rounded-lg
              text-gray-400
              transition
              hover:bg-gray-100
              hover:text-gray-700
              disabled:cursor-not-allowed
              disabled:opacity-50
            "
            aria-label="Close"
          >
            <X size={18} />
          </button>

        </div>

        {/* ACTIONS */}

        <div
          className="
            flex
            flex-col-reverse
            gap-2
            border-t
            border-gray-100
            bg-gray-50/70
            p-4
            sm:flex-row
            sm:justify-end
          "
        >

          <button
            type="button"
            onClick={onCancel}
            disabled={loading}
            className="
              inline-flex
              h-10
              w-full
              items-center
              justify-center
              rounded-xl
              border
              border-gray-200
              bg-white
              px-4
              text-sm
              font-semibold
              text-gray-600
              transition
              hover:bg-gray-50
              disabled:cursor-not-allowed
              disabled:opacity-50
              sm:w-auto
            "
          >
            {cancelText}
          </button>

          <button
            type="button"
            onClick={onConfirm}
            disabled={loading}
            className={`
              inline-flex
              h-10
              w-full
              items-center
              justify-center
              gap-2
              rounded-xl
              px-4
              text-sm
              font-semibold
              text-white
              transition
              disabled:cursor-not-allowed
              disabled:opacity-60
              ${
                danger
                  ? "bg-red-600 hover:bg-red-700"
                  : "bg-[#16A34A] hover:bg-[#15803D]"
              }
              sm:w-auto
            `}
          >
            {loading && (
              <Loader2
                size={16}
                className="animate-spin"
              />
            )}

            {loading ? "Please wait..." : confirmText}
          </button>

        </div>

      </div>
    </div>
  );
}