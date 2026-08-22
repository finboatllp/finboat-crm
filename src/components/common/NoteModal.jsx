import { FileText, X } from "lucide-react";

export default function NoteModal({
  open,
  onClose,
  onSave,
  loading = false,
}) {
  if (!open) return null;

  const handleSubmit = (event) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    const noteData = {
      title: formData.get("title"),
      note: formData.get("note"),
    };

    onSave?.(noteData);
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

        <div
          className="
            flex
            shrink-0
            items-center
            justify-between
            border-b
            border-gray-100
            px-5
            py-4
            sm:px-6
          "
        >
          <div>
            <h2 className="text-base font-bold text-gray-900 sm:text-lg">
              Add Note
            </h2>

            <p className="mt-1 text-xs text-gray-400">
              Add an internal note for this lead.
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

            <div className="space-y-4">

              {/* TITLE */}

              <div>
                <label
                  htmlFor="note-title"
                  className="
                    mb-1.5
                    block
                    text-xs
                    font-semibold
                    text-gray-600
                  "
                >
                  Note Title
                  <span className="ml-1 text-red-500">
                    *
                  </span>
                </label>

                <input
                  id="note-title"
                  name="title"
                  type="text"
                  required
                  placeholder="Enter note title"
                  className={inputClass}
                />
              </div>

              {/* NOTE */}

              <div>
                <label
                  htmlFor="note-description"
                  className="
                    mb-1.5
                    flex
                    items-center
                    gap-1.5
                    text-xs
                    font-semibold
                    text-gray-600
                  "
                >
                  <FileText
                    size={14}
                    className="text-gray-400"
                  />

                  Note
                  <span className="text-red-500">
                    *
                  </span>
                </label>

                <textarea
                  id="note-description"
                  name="note"
                  rows={6}
                  required
                  placeholder="Write your note here..."
                  className={`
                    ${inputClass}
                    h-auto
                    resize-none
                    py-3
                  `}
                />
              </div>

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
              {loading ? "Saving..." : "Save Note"}
            </button>

          </div>
        </form>

      </div>
    </div>
  );
}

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