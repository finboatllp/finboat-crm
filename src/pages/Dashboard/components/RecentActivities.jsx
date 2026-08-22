import {
  CheckCircle2,
  FileText,
  UserPlus,
} from "lucide-react";

const activities = [
  {
    title: "Loan application approved",
    description: "Rahul Sharma's application was approved.",
    time: "10 min ago",
    icon: CheckCircle2,
  },
  {
    title: "New customer added",
    description: "Neha Verma was added as a customer.",
    time: "32 min ago",
    icon: UserPlus,
  },
  {
    title: "Document uploaded",
    description: "KYC documents uploaded for Amit Kumar.",
    time: "1 hour ago",
    icon: FileText,
  },
  {
    title: "Loan application submitted",
    description: "Priya Singh submitted a business loan.",
    time: "2 hours ago",
    icon: FileText,
  },
];

export default function RecentActivities() {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-6">

      <div>

        <h3 className="text-base font-bold text-[#111111]">
          Recent Activities
        </h3>

        <p className="mt-1 text-xs text-gray-400">
          Latest CRM activity
        </p>

      </div>

      <div className="mt-5 space-y-5">

        {activities.map((activity) => {
          const Icon = activity.icon;

          return (
            <div
              key={`${activity.title}-${activity.time}`}
              className="flex gap-3"
            >

              <div className="relative">

                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F0FDF4] text-[#16A34A]">
                  <Icon size={16} />
                </div>

              </div>

              <div className="min-w-0">

                <p className="text-xs font-semibold text-[#111111]">
                  {activity.title}
                </p>

                <p className="mt-1 text-[11px] leading-5 text-gray-400">
                  {activity.description}
                </p>

                <p className="mt-1 text-[10px] text-gray-400">
                  {activity.time}
                </p>

              </div>

            </div>
          );
        })}

      </div>
    </div>
  );
}