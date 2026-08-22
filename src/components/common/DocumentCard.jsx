import {
  CheckCircle2,
  Download,
  Eye,
  FileText,
  Upload,
  XCircle,
} from "lucide-react";

export default function DocumentCard({
  title,
  description,
  fileName = "",
  status = "pending",
  onUpload,
  onView,
  onDownload,
}) {
  const isUploaded = status === "uploaded";
  const isRejected = status === "rejected";

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4 transition hover:border-gray-300">

      {/* TOP */}

      <div className="flex items-start gap-3">

        {/* ICON */}

        <div
          className={`
            flex
            h-10
            w-10
            shrink-0
            items-center
            justify-center
            rounded-lg
            ${
              isUploaded
                ? "bg-[#F0FDF4] text-[#16A34A]"
                : isRejected
                ? "bg-red-50 text-red-500"
                : "bg-gray-100 text-gray-500"
            }
          `}
        >
          <FileText size={18} />
        </div>

        {/* TITLE */}

        <div className="min-w-0 flex-1">

          <h3 className="truncate text-sm font-bold text-gray-800">
            {title}
          </h3>

          <p className="mt-1 text-xs leading-5 text-gray-400">
            {description}
          </p>

        </div>

        {/* STATUS */}

        {isUploaded && (
          <CheckCircle2
            size={18}
            className="shrink-0 text-[#16A34A]"
          />
        )}

        {isRejected && (
          <XCircle
            size={18}
            className="shrink-0 text-red-500"
          />
        )}

      </div>

      {/* FILE */}

      {isUploaded && fileName && (
        <div className="mt-4 flex items-center gap-2 rounded-lg bg-gray-50 px-3 py-2.5">

          <FileText
            size={15}
            className="shrink-0 text-gray-400"
          />

          <p className="min-w-0 flex-1 truncate text-xs font-medium text-gray-600">
            {fileName}
          </p>

        </div>
      )}

      {/* ACTIONS */}

      <div className="mt-4 flex flex-wrap gap-2">

        {!isUploaded && (
          <button
            type="button"
            onClick={onUpload}
            className="
              inline-flex
              h-9
              flex-1
              items-center
              justify-center
              gap-2
              rounded-lg
              bg-[#16A34A]
              px-3
              text-xs
              font-semibold
              text-white
              transition
              hover:bg-[#15803D]
              sm:flex-none
            "
          >
            <Upload size={14} />
            Upload
          </button>
        )}

        {isUploaded && (
          <>
            <button
              type="button"
              onClick={onView}
              className="
                inline-flex
                h-9
                flex-1
                items-center
                justify-center
                gap-2
                rounded-lg
                border
                border-gray-200
                bg-white
                px-3
                text-xs
                font-semibold
                text-gray-600
                transition
                hover:border-[#16A34A]
                hover:text-[#16A34A]
                sm:flex-none
              "
            >
              <Eye size={14} />
              View
            </button>

            <button
              type="button"
              onClick={onDownload}
              className="
                inline-flex
                h-9
                flex-1
                items-center
                justify-center
                gap-2
                rounded-lg
                border
                border-gray-200
                bg-white
                px-3
                text-xs
                font-semibold
                text-gray-600
                transition
                hover:border-[#16A34A]
                hover:text-[#16A34A]
                sm:flex-none
              "
            >
              <Download size={14} />
              Download
            </button>
          </>
        )}

      </div>

    </div>
  );
}