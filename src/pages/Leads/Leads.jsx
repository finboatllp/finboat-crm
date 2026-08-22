import { useNavigate } from "react-router-dom";
import { useMemo, useState } from "react";
import {
  Download,
  Filter,
  Plus,
  SlidersHorizontal,
} from "lucide-react";

import Button from "../../components/common/Button";
import SearchBox from "../../components/common/SearchBox";
import LeadTable from "./components/LeadTable";
import LeadMobileCard from "./components/LeadMobileCard";
import { useLeads } from "../../context/LeadContext";
const leadsData = [
  {
    id: "LEAD-1001",
    name: "Rahul Sharma",
    phone: "+91 98765 43210",
    email: "rahul.sharma@gmail.com",
    source: "Website",
    loanType: "Personal Loan",
    amount: "₹5,00,000",
    assignedTo: "Amit Kumar",
    status: "New",
    followUp: "20 Aug 2026",
  },
  {
    id: "LEAD-1002",
    name: "Priya Singh",
    phone: "+91 98765 11223",
    email: "priya.singh@gmail.com",
    source: "Referral",
    loanType: "Business Loan",
    amount: "₹15,00,000",
    assignedTo: "Neha Verma",
    status: "Contacted",
    followUp: "21 Aug 2026",
  },
  {
    id: "LEAD-1003",
    name: "Amit Kumar",
    phone: "+91 98111 22334",
    email: "amit.kumar@gmail.com",
    source: "Facebook",
    loanType: "Home Loan",
    amount: "₹30,00,000",
    assignedTo: "Rahul Mehta",
    status: "Qualified",
    followUp: "22 Aug 2026",
  },
  {
    id: "LEAD-1004",
    name: "Neha Verma",
    phone: "+91 98989 33445",
    email: "neha.verma@gmail.com",
    source: "Website",
    loanType: "Personal Loan",
    amount: "₹6,00,000",
    assignedTo: "Amit Kumar",
    status: "Follow Up",
    followUp: "23 Aug 2026",
  },
  {
    id: "LEAD-1005",
    name: "Vikas Gupta",
    phone: "+91 97654 44556",
    email: "vikas.gupta@gmail.com",
    source: "Google Ads",
    loanType: "Car Loan",
    amount: "₹8,50,000",
    assignedTo: "Neha Verma",
    status: "New",
    followUp: "24 Aug 2026",
  },
  {
    id: "LEAD-1006",
    name: "Pooja Sharma",
    phone: "+91 96543 55667",
    email: "pooja.sharma@gmail.com",
    source: "Referral",
    loanType: "Education Loan",
    amount: "₹5,00,000",
    assignedTo: "Rahul Mehta",
    status: "Lost",
    followUp: "—",
  },
  {
    id: "LEAD-1007",
    name: "Rohit Singh",
    phone: "+91 95432 66778",
    email: "rohit.singh@gmail.com",
    source: "Website",
    loanType: "Business Loan",
    amount: "₹18,00,000",
    assignedTo: "Amit Kumar",
    status: "Qualified",
    followUp: "25 Aug 2026",
  },
  {
    id: "LEAD-1008",
    name: "Anjali Verma",
    phone: "+91 94321 77889",
    email: "anjali.verma@gmail.com",
    source: "Instagram",
    loanType: "Home Loan",
    amount: "₹35,00,000",
    assignedTo: "Neha Verma",
    status: "Contacted",
    followUp: "26 Aug 2026",
  },
];

export default function Leads() {
  const { leads } = useLeads();
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [source, setSource] = useState("All");
  const [loanType, setLoanType] = useState("All");
  const navigate = useNavigate();

  const filteredLeads = useMemo(() => {
    return leadsData.filter((lead) => {
      const searchText = search.toLowerCase().trim();

      const matchesSearch =
        lead.name.toLowerCase().includes(searchText) ||
        lead.id.toLowerCase().includes(searchText) ||
        lead.phone.toLowerCase().includes(searchText) ||
        lead.email.toLowerCase().includes(searchText);

      const matchesStatus =
        status === "All" || lead.status === status;

      const matchesSource =
        source === "All" || lead.source === source;

      const matchesLoanType =
        loanType === "All" || lead.loanType === loanType;

      return (
        matchesSearch &&
        matchesStatus &&
        matchesSource &&
        matchesLoanType
      );
    });
  }, [search, status, source, loanType]);

  const clearFilters = () => {
    setSearch("");
    setStatus("All");
    setSource("All");
    setLoanType("All");
  };

  return (
    <div className="w-full min-w-0 space-y-5">

      {/* =====================================================
          PAGE HEADER
      ===================================================== */}

      <section className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

        <div className="min-w-0">

          <p className="text-sm font-medium text-gray-500">
            Lead Management
          </p>

          <h1 className="mt-1 text-2xl font-bold tracking-tight text-[#111111] sm:text-3xl">
            Leads
          </h1>

          <p className="mt-1.5 max-w-xl text-xs leading-5 text-gray-400 sm:text-sm">
            Manage, track and convert your leads from one place.
          </p>

        </div>

        {/* ACTIONS */}

        <div className="grid w-full grid-cols-2 gap-2 sm:flex sm:w-auto">

          <Button
            variant="secondary"
            icon={Download}
            className="w-full sm:w-auto"
          >
            Export
          </Button>

         <Button
  icon={Plus}
  onClick={() => navigate("/leads/add")}
  className="w-full sm:w-auto"
>
  Add Lead
</Button>

        </div>

      </section>

      {/* =====================================================
          FILTER SECTION
      ===================================================== */}

      <section className="w-full rounded-2xl border border-gray-200 bg-white p-3.5 sm:p-4">

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-[minmax(260px,1fr)_160px_160px_180px_auto] lg:items-center">

          {/* SEARCH */}

          <div className="min-w-0">

            <SearchBox
              value={search}
              onChange={setSearch}
              placeholder="Search lead, ID, phone or email..."
            />

          </div>

          {/* STATUS */}

          <div className="relative">

            <Filter
              size={15}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <select
              value={status}
              onChange={(event) =>
                setStatus(event.target.value)
              }
              className="
                h-10
                w-full
                appearance-none
                rounded-lg
                border
                border-gray-200
                bg-white
                pl-9
                pr-3
                text-xs
                font-medium
                text-gray-600
                outline-none
                transition
                focus:border-[#16A34A]
                focus:ring-2
                focus:ring-[#16A34A]/10
              "
            >
              <option value="All">All Status</option>
              <option value="New">New</option>
              <option value="Contacted">Contacted</option>
              <option value="Qualified">Qualified</option>
              <option value="Follow Up">Follow Up</option>
              <option value="Lost">Lost</option>
            </select>

          </div>

          {/* SOURCE */}

          <div className="relative">

            <SlidersHorizontal
              size={15}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <select
              value={source}
              onChange={(event) =>
                setSource(event.target.value)
              }
              className="
                h-10
                w-full
                appearance-none
                rounded-lg
                border
                border-gray-200
                bg-white
                pl-9
                pr-3
                text-xs
                font-medium
                text-gray-600
                outline-none
                transition
                focus:border-[#16A34A]
                focus:ring-2
                focus:ring-[#16A34A]/10
              "
            >
              <option value="All">All Sources</option>
              <option value="Website">Website</option>
              <option value="Referral">Referral</option>
              <option value="Facebook">Facebook</option>
              <option value="Google Ads">Google Ads</option>
              <option value="Instagram">Instagram</option>
            </select>

          </div>

          {/* LOAN TYPE */}

          <div className="relative">

            <SlidersHorizontal
              size={15}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <select
              value={loanType}
              onChange={(event) =>
                setLoanType(event.target.value)
              }
              className="
                h-10
                w-full
                appearance-none
                rounded-lg
                border
                border-gray-200
                bg-white
                pl-9
                pr-3
                text-xs
                font-medium
                text-gray-600
                outline-none
                transition
                focus:border-[#16A34A]
                focus:ring-2
                focus:ring-[#16A34A]/10
              "
            >
              <option value="All">All Loan Types</option>
              <option value="Personal Loan">
                Personal Loan
              </option>
              <option value="Business Loan">
                Business Loan
              </option>
              <option value="Home Loan">
                Home Loan
              </option>
              <option value="Car Loan">
                Car Loan
              </option>
              <option value="Education Loan">
                Education Loan
              </option>
            </select>

          </div>

          {/* COUNT */}

          <div className="flex h-10 items-center justify-center rounded-lg bg-[#F7F8F7] px-3 text-xs text-gray-500">

            Showing{" "}

            <strong className="mx-1 font-semibold text-gray-800">
              {filteredLeads.length}
            </strong>

            leads

          </div>

        </div>

      </section>

      {/* =====================================================
          DESKTOP TABLE
      ===================================================== */}

     <section className="hidden w-full min-w-0 md:block">
  <LeadTable leads={filteredLeads} />
  </section>
      {/* =====================================================
          MOBILE CARDS
      ===================================================== */}

      <section className="grid w-full min-w-0 grid-cols-1 gap-3 md:hidden">

        {filteredLeads.length > 0 ? (

          filteredLeads.map((lead) => (
            <LeadMobileCard
              key={lead.id}
              lead={lead}
            />
          ))

        ) : (

          <EmptyLeads
            clearFilters={clearFilters}
          />

        )}

      </section>

    </div>
  );
}

/* =========================================================
   DESKTOP TABLE ROW
========================================================= */

function LeadTableRow({ lead }) {
  return (
    <tr className="border-b border-gray-100 last:border-b-0 hover:bg-[#FAFFFC]">

      {/* LEAD */}

      <td className="px-5 py-4">

        <div className="flex min-w-0 items-center gap-3">

          <Initials name={lead.name} />

          <div className="min-w-0">

            <p className="truncate text-sm font-semibold text-[#111111]">
              {lead.name}
            </p>

            <p className="mt-0.5 text-xs text-gray-400">
              {lead.id}
            </p>

          </div>

        </div>

      </td>

      {/* CONTACT */}

      <td className="px-5 py-4">

        <p className="text-sm text-gray-600">
          {lead.phone}
        </p>

        <p className="mt-0.5 truncate text-xs text-gray-400">
          {lead.email}
        </p>

      </td>

      {/* SOURCE */}

      <td className="px-5 py-4 text-sm text-gray-600">
        {lead.source}
      </td>

      {/* LOAN TYPE */}

      <td className="px-5 py-4 text-sm font-medium text-gray-700">
        {lead.loanType}
      </td>

      {/* AMOUNT */}

      <td className="px-5 py-4 text-sm font-semibold text-[#111111]">
        {lead.amount}
      </td>

      {/* ASSIGNED */}

      <td className="px-5 py-4 text-sm text-gray-600">
        {lead.assignedTo}
      </td>

      {/* STATUS */}

      <td className="px-5 py-4">
        <LeadStatus status={lead.status} />
      </td>

    </tr>
  );
}

/* =========================================================
   MOBILE CARD
========================================================= */

// 

/* =========================================================
   DETAIL
========================================================= */

function LeadDetail({
  label,
  value,
  strong = false,
}) {
  return (
    <div className="min-w-0">

      <p className="text-[9px] font-medium uppercase tracking-wide text-gray-400">
        {label}
      </p>

      <p
        className={[
          "mt-1 truncate text-xs",
          strong
            ? "font-semibold text-[#111111]"
            : "font-medium text-gray-600",
        ].join(" ")}
      >
        {value}
      </p>

    </div>
  );
}

/* =========================================================
   INITIALS
========================================================= */

function Initials({ name }) {
  const initials = name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F0FDF4] text-xs font-bold text-[#15803D]">
      {initials}
    </div>
  );
}

/* =========================================================
   STATUS
========================================================= */

function LeadStatus({ status }) {
  const styles = {
    New: "bg-blue-50 text-blue-600",
    Contacted: "bg-purple-50 text-purple-600",
    Qualified: "bg-green-50 text-green-600",
    "Follow Up": "bg-amber-50 text-amber-600",
    Lost: "bg-gray-100 text-gray-500",
  };

  return (
    <span
      className={[
        "inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-semibold",
        styles[status] || "bg-gray-100 text-gray-500",
      ].join(" ")}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />

      {status}
    </span>
  );
}

/* =========================================================
   EMPTY STATE
========================================================= */

function EmptyLeads({ clearFilters }) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white px-5 py-12 text-center">

      <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-gray-100 text-gray-400">
        <Filter size={19} />
      </div>

      <h3 className="mt-3 text-sm font-semibold text-gray-700">
        No leads found
      </h3>

      <p className="mx-auto mt-1 max-w-xs text-xs leading-5 text-gray-400">
        Try changing your search or filter options.
      </p>

      <button
        type="button"
        onClick={clearFilters}
        className="mt-4 text-xs font-semibold text-[#16A34A] hover:text-[#15803D]"
      >
        Clear Filters
      </button>

    </div>
  );
}