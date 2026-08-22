import {
  CalendarDays,
  Clock3,
  FileText,
  Flag,
  X,
} from "lucide-react";

export default function FollowUpModal({
  open,
  onClose,
  onSave,
  loading = false,
}) {
  if (!open) return null;

  const handleSubmit = (event) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    const followUpData = {
      date: formData.get("date"),
      time: formData.get("time"),
      type: formData.get("type"),
      priority: formData.get("priority"),
      reminder: formData.get("reminder"),
      notes: formData.get("notes"),
    };

    onSave?.(followUpData);
  };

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
        if (
          event.target === event.currentTarget &&
          !loading
        ) {
          onClose();
        }
      }}
    >
      <div
        className="
          flex
          max-h-[90vh]
          w-full
          max-w-lg
          flex-col
          overflow-hidden
          rounded-2xl
          border
          border-gray-200
          bg-white
          shadow-2xl
        "
      >

        {/* HEADER */}

        <div className="flex shrink-0 items-center justify-between border-b border-gray-100 px-5 py-4 sm:px-6">

          <div>
            <h2 className="text-base font-bold text-gray-900 sm:text-lg">
              Add Follow-up
            </h2>

            <p className="mt-1 text-xs text-gray-400">
              Schedule the next follow-up for this lead.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={loading}
            className="
              flex
              h-9
              w-9
              shrink-0
              items-center
              justify-center
              rounded-lg
              text-gray-400
              transition
              hover:bg-gray-100
              hover:text-gray-700
              disabled:opacity-50
            "
          >
            <X size={18} />
          </button>

        </div>

        {/* FORM */}

        <form
          onSubmit={handleSubmit}
          className="flex min-h-0 flex-1 flex-col"
        >

          <div className="overflow-y-auto px-5 py-5 sm:px-6">

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

              {/* DATE */}

              <FormField
                label="Follow-up Date"
                icon={CalendarDays}
                required
              >
                <input
                  type="date"
                  name="date"
                  required
                  className={inputClass}
                />
              </FormField>

              {/* TIME */}

              <FormField
                label="Follow-up Time"
                icon={Clock3}
                required
              >
                <input
                  type="time"
                  name="time"
                  required
                  className={inputClass}
                />
              </FormField>

              {/* TYPE */}

              <FormField
                label="Follow-up Type"
                required
              >
                <select
                  name="type"
                  defaultValue="Call"
                  className={inputClass}
                >
                  <option value="Call">
                    Call
                  </option>

                  <option value="Meeting">
                    Meeting
                  </option>

                  <option value="WhatsApp">
                    WhatsApp
                  </option>

                  <option value="Email">
                    Email
                  </option>

                  <option value="Visit">
                    Visit
                  </option>
                </select>
              </FormField>

              {/* PRIORITY */}

              <FormField
                label="Priority"
                icon={Flag}
              >
                <select
                  name="priority"
                  defaultValue="Medium"
                  className={inputClass}
                >
                  <option value="Low">
                    Low
                  </option>

                  <option value="Medium">
                    Medium
                  </option>

                  <option value="High">
                    High
                  </option>

                  <option value="Urgent">
                    Urgent
                  </option>
                </select>
              </FormField>

              {/* REMINDER */}

              <FormField
                label="Reminder"
                className="sm:col-span-2"
              >
                <select
                  name="reminder"
                  defaultValue="30 minutes before"
                  className={inputClass}
                >
                  <option value="No reminder">
                    No reminder
                  </option>

                  <option value="15 minutes before">
                    15 minutes before
                  </option>

                  <option value="30 minutes before">
                    30 minutes before
                  </option>

                  <option value="1 hour before">
                    1 hour before
                  </option>

                  <option value="1 day before">
                    1 day before
                  </option>
                </select>
              </FormField>

              {/* NOTES */}

              <FormField
                label="Notes"
                icon={FileText}
                className="sm:col-span-2"
              >
                <textarea
                  name="notes"
                  rows={4}
                  placeholder="Add follow-up notes..."
                  className={`${inputClass} resize-none`}
                />
              </FormField>

            </div>

          </div>

          {/* FOOTER */}

          <div
            className="
              flex
              shrink-0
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
              onClick={onClose}
              disabled={loading}
              className="
                h-10
                w-full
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
                disabled:opacity-50
                sm:w-auto
              "
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className="
                h-10
                w-full
                rounded-xl
                bg-[#16A34A]
                px-5
                text-sm
                font-semibold
                text-white
                transition
                hover:bg-[#15803D]
                disabled:cursor-not-allowed
                disabled:opacity-60
                sm:w-auto
              "
            >
              {loading
                ? "Saving..."
                : "Save Follow-up"}
            </button>

          </div>

        </form>

      </div>
    </div>
  );
}

/* =====================================================
   FORM FIELD
===================================================== */

function FormField({
  label,
  icon: Icon,
  required = false,
  children,
  className = "",
}) {
  return (
    <div className={className}>

      <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-gray-600">

        {Icon && (
          <Icon
            size={14}
            className="text-gray-400"
          />
        )}

        {label}

        {required && (
          <span className="text-red-500">
            *
          </span>
        )}

      </label>

      {children}

    </div>
  );
}

/* =====================================================
   INPUT CLASS
===================================================== */

const inputClass = `
  h-10
  w-full
  rounded-xl
  border
  border-gray-200
  bg-white
  px-3
  text-sm
  text-gray-700
  outline-none
  transition
  placeholder:text-gray-400
  hover:border-gray-300
  focus:border-[#16A34A]
  focus:ring-2
  focus:ring-[#16A34A]/10
`;