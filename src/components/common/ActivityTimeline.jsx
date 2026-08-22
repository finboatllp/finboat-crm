import {
  CalendarDays,
  CheckCircle2,
  FileText,
  Phone,
  Plus,
  UserRound,
} from "lucide-react";

const activityIcons = {
  created: UserRound,
  call: Phone,
  note: FileText,
  followup: CalendarDays,
  status: CheckCircle2,
};

export default function ActivityTimeline({
  activities = [],
}) {
  if (!activities.length) {
    return (
      <div className="rounded-xl bg-gray-50 px-4 py-8 text-center">
        <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-white text-gray-400">
          <Plus size={18} />
        </div>

        <p className="mt-3 text-sm font-semibold text-gray-600">
          No activity yet
        </p>

        <p className="mt-1 text-xs text-gray-400">
          Lead activities will appear here.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-0">
      {activities.map((activity, index) => {
        const Icon =
          activityIcons[activity.type] ||
          FileText;

        const isLast =
          index === activities.length - 1;

        return (
          <div
            key={activity.id || index}
            className="relative flex gap-3 pb-6"
          >
            {/* ICON + LINE */}

            <div className="relative flex w-9 shrink-0 justify-center">

              <div className="relative z-10 flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 bg-white text-[#16A34A]">
                <Icon size={16} />
              </div>

              {!isLast && (
                <div className="absolute left-1/2 top-9 h-full w-px -translate-x-1/2 bg-gray-200" />
              )}

            </div>

            {/* CONTENT */}

            <div className="min-w-0 flex-1">

              <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">

                <h3 className="text-sm font-bold text-gray-800">
                  {activity.title}
                </h3>

                <span className="text-[11px] text-gray-400">
                  {activity.date}
                </span>

              </div>

              {activity.description && (
                <p className="mt-1 text-xs leading-5 text-gray-500">
                  {activity.description}
                </p>
              )}

              {activity.user && (
                <p className="mt-2 text-[11px] font-medium text-gray-400">
                  By {activity.user}
                </p>
              )}

            </div>
          </div>
        );
      })}
    </div>
  );
}