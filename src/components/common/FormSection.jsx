export default function FormSection({
  title,
  description,
  children,
}) {
  return (
    <section className="w-full overflow-hidden rounded-2xl border border-gray-200 bg-white">

      {/* Header */}

      <div className="border-b border-gray-100 px-4 py-4 sm:px-6">

        <h2 className="text-sm font-bold text-[#111111] sm:text-base">
          {title}
        </h2>

        {description && (
          <p className="mt-1 text-xs leading-5 text-gray-400">
            {description}
          </p>
        )}

      </div>

      {/* Form Content */}

      <div className="p-4 sm:p-6">
        {children}
      </div>

    </section>
  );
}