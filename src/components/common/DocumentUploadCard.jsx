import { useRef } from "react";

import {
  Upload,
  Eye,
  Download,
  Trash2,
  FileText,
} from "lucide-react";

export default function DocumentUploadCard({
  title,
  description,
  documentType,
  documents = [],
  onUpload,
  onView,
  onDownload,
  onRemove,
}) {
  const inputRef = useRef(null);

  const document = documents.find(
    (item) => item.type === documentType
  );

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    onUpload(documentType, file);

    event.target.value = "";
  };

  return (
    <div
      className="
        rounded-2xl
        border
        border-gray-200
        bg-white
        p-4
      "
    >

      {/* HEADER */}

      <div className="flex items-start gap-3">

        <div
          className="
            flex
            h-10
            w-10
            shrink-0
            items-center
            justify-center
            rounded-xl
            bg-[#F0FDF4]
            text-[#16A34A]
          "
        >
          <FileText size={18} />
        </div>

        <div className="min-w-0 flex-1">

          <h3
            className="
              text-sm
              font-bold
              text-gray-900
            "
          >
            {title}
          </h3>

          <p
            className="
              mt-1
              text-xs
              leading-5
              text-gray-400
            "
          >
            {description}
          </p>

        </div>

      </div>

      {/* DOCUMENT */}

      {document ? (
        <div
          className="
            mt-4
            rounded-xl
            border
            border-[#BBF7D0]
            bg-[#F0FDF4]
            p-3
          "
        >

          <div className="flex items-center gap-3">

            <div
              className="
                flex
                h-9
                w-9
                shrink-0
                items-center
                justify-center
                rounded-lg
                bg-white
                text-[#16A34A]
              "
            >
              <FileText size={17} />
            </div>

            <div className="min-w-0 flex-1">

              <p
                className="
                  truncate
                  text-xs
                  font-semibold
                  text-gray-700
                "
              >
                {document.name}
              </p>

              <p
                className="
                  mt-0.5
                  text-[10px]
                  text-gray-400
                "
              >
                Uploaded
              </p>

            </div>

          </div>

          {/* ACTIONS */}

          <div
            className="
              mt-3
              flex
              flex-wrap
              gap-2
            "
          >

            <button
              type="button"
              onClick={() => onView(document)}
              className="
                inline-flex
                h-9
                items-center
                justify-center
                gap-1.5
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
              "
            >
              <Eye size={14} />
              View
            </button>

            <button
              type="button"
              onClick={() => onDownload(document)}
              className="
                inline-flex
                h-9
                items-center
                justify-center
                gap-1.5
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
              "
            >
              <Download size={14} />
              Download
            </button>

            <button
              type="button"
              onClick={() =>
                onRemove(document.id)
              }
              className="
                inline-flex
                h-9
                items-center
                justify-center
                gap-1.5
                rounded-lg
                border
                border-red-100
                bg-white
                px-3
                text-xs
                font-semibold
                text-red-500
                transition
                hover:bg-red-50
              "
            >
              <Trash2 size={14} />
              Remove
            </button>

          </div>

        </div>
      ) : (
        <div className="mt-4">

          <input
            ref={inputRef}
            type="file"
            accept=".pdf,.jpg,.jpeg,.png"
            onChange={handleFileChange}
            className="hidden"
          />

          <button
            type="button"
            onClick={() =>
              inputRef.current?.click()
            }
            className="
              flex
              w-full
              items-center
              justify-center
              gap-2
              rounded-xl
              border
              border-dashed
              border-gray-300
              bg-gray-50
              px-4
              py-4
              text-xs
              font-semibold
              text-gray-500
              transition
              hover:border-[#16A34A]
              hover:bg-[#F0FDF4]
              hover:text-[#16A34A]
            "
          >
            <Upload size={16} />

            Upload Document
          </button>

          <p
            className="
              mt-2
              text-center
              text-[10px]
              text-gray-400
            "
          >
            PDF, JPG, JPEG or PNG
          </p>

        </div>
      )}

    </div>
  );
}