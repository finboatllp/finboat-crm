import {
  BriefcaseBusiness,
  CircleDollarSign,
  ReceiptText,
  Users,
  WalletCards,
} from "lucide-react";

import DashboardStatCard from "./components/DashboardStatCard";
import BusinessOverview from "./components/BusinessOverview";
import LoanStatusCard from "./components/LoanStatusCard";
import RecentApplications from "./components/RecentApplications";
import RecentActivities from "./components/RecentActivities";

export default function Dashboard() {
  return (
    <div className="space-y-6">

      {/* =================================================
          HEADER
      ================================================= */}

      <section className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">

        <div>

          <p className="text-sm text-gray-500">
            Welcome back, Admin 👋
          </p>

          <h2 className="mt-1 text-2xl font-bold tracking-tight text-[#111111] sm:text-3xl">
            Owner Dashboard
          </h2>

          <p className="mt-2 text-xs text-gray-400 sm:text-sm">
            Here's what's happening with your business today.
          </p>

        </div>

        <button
          type="button"
          className="flex w-fit items-center gap-2 rounded-lg bg-[#16A34A] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#15803D]"
        >
          <BriefcaseBusiness size={17} />

          New Application
        </button>

      </section>

      {/* =================================================
          TOP STATISTICS
      ================================================= */}

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

        <DashboardStatCard
          title="Total Employees"
          value="85"
          change="+5.2%"
          subtitle="Active employees"
          icon={Users}
        />

        <DashboardStatCard
          title="Present Today"
          value="78"
          change="91.8%"
          subtitle="Attendance today"
          icon={Users}
        />

        <DashboardStatCard
          title="Total Customers"
          value="4,850"
          change="+12.5%"
          subtitle="Registered customers"
          icon={Users}
        />

        <DashboardStatCard
          title="Monthly Business"
          value="₹8.6 Cr"
          change="+14.8%"
          subtitle="Current month"
          icon={BriefcaseBusiness}
        />

      </section>

      {/* =================================================
          FINANCIAL STATISTICS
      ================================================= */}

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">

        <DashboardStatCard
          title="Monthly Payout"
          value="₹21.5 L"
          change="+6.4%"
          subtitle="Current month payout"
          icon={WalletCards}
        />

        <DashboardStatCard
          title="Monthly Expense"
          value="₹15.5 L"
          change="+3.1%"
          subtitle="Current month expense"
          icon={ReceiptText}
        />

        <DashboardStatCard
          title="Net Profit"
          value="₹6.0 L"
          change="+9.7%"
          subtitle="Current month profit"
          icon={CircleDollarSign}
        />

      </section>

      {/* =================================================
          BUSINESS + LOAN STATUS
      ================================================= */}

      <section className="grid grid-cols-1 gap-6 xl:grid-cols-3">

        <div className="xl:col-span-2">
          <BusinessOverview />
        </div>

        <LoanStatusCard />

      </section>

      {/* =================================================
          APPLICATIONS + ACTIVITIES
      ================================================= */}

      <section className="grid grid-cols-1 gap-6 xl:grid-cols-2">

        <RecentApplications />

        <RecentActivities />

      </section>

    </div>
  );
}