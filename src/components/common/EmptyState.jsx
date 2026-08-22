import { SearchX } from "lucide-react";

export default function EmptyState({
  title = "No data found",
  description = "There are no records to display.",
}) {
  return (
    <div className="flex min-h-[280px] flex-col items-center justify-center px-6 text-center">

      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gray-100 text-gray-400">
        <SearchX size={22} />
      </div>

      <h3 className="mt-4 text-sm font-semibold text-gray-700">
        {title}
      </h3>

      <p className="mt-1 max-w-sm text-xs leading-5 text-gray-400">
        {description}
      </p>

    </div>
  );
}