import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function PageHeader({
  title,
  description,
  breadcrumb,
  backButton = false,
  actions,
  className = "",
}) {
  const navigate = useNavigate();

  return (
    <div
      className={`
        mb-6
        flex
        flex-col
        gap-4
        lg:flex-row
        lg:items-center
        lg:justify-between
        ${className}
      `}
    >
      {/* Left */}
      <div className="min-w-0">
        {/* Breadcrumb */}
        {breadcrumb && (
          <div className="mb-2 flex flex-wrap items-center gap-1.5 text-xs text-gray-500">
            {breadcrumb}
          </div>
        )}

        <div className="flex items-center gap-3">
          {backButton && (
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="
                flex
                h-9
                w-9
                shrink-0
                items-center
                justify-center
                rounded-lg
                border
                border-gray-200
                bg-white
                text-gray-600
                transition
                hover:border-[#16A34A]
                hover:text-[#16A34A]
              "
              aria-label="Go back"
            >
              <ArrowLeft size={17} />
            </button>
          )}

          <div className="min-w-0">
            <h1 className="
              truncate
              text-xl
              font-bold
              tracking-tight
              text-[#111111]
              sm:text-2xl
              lg:text-3xl
            ">
              {title}
            </h1>

            {description && (
              <p className="
                mt-1
                max-w-2xl
                text-xs
                leading-5
                text-gray-500
                sm:text-sm
              ">
                {description}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Right Actions */}
      {actions && (
        <div className="
          flex
          w-full
          flex-wrap
          items-center
          gap-2
          sm:w-auto
        ">
          {actions}
        </div>
      )}
    </div>
  );
}