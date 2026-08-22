import {
  CalendarDays,
  Edit3,
  Eye,
  Mail,
  MoreHorizontal,
  Phone,
  UserRound,
  Wallet,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

export default function LeadMobileCard({
  lead,
}) {
  const navigate = useNavigate();

  const handleView = () => {
    navigate(`/leads/${lead.id}`);
  };

 


  const handleCall = () => {
    window.location.href = `tel:${lead.phone}`;
  };
  const handleEdit = () => {
  navigate(`/leads/${lead.id}/edit`);
};

  return (
    <article className="w-full min-w-0 overflow-hidden rounded-2xl border border-gray-200 bg-white">

      {/* =====================================================
          CARD HEADER
      ===================================================== */}

      <div className="flex min-w-0 items-start gap-3 p-4">

        {/* AVATAR */}

        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#F0FDF4] text-xs font-bold text-[#15803D]">
          {getInitials(lead.name)}
        </div>

        {/* NAME */}

        <div className="min-w-0 flex-1">

          <div className="flex min-w-0 items-start justify-between gap-2">

            <div className="min-w-0">

              <button
                type="button"
                onClick={handleView}
                className="
                  block
                  max-w-full
                  truncate
                  text-left
                  text-sm
                  font-bold
                  text-[#111111]
                  hover:text-[#16A34A]
                "
              >
                {lead.name}
              </button>

              <p className="mt-0.5 truncate text-[10px] text-gray-400">
                {lead.id}
              </p>

            </div>

            <LeadStatus status={lead.status} />

          </div>

        </div>

        {/* MORE */}

        <button
          type="button"
          className="
            flex
            h-8
            w-8
            shrink-0
            items-center
            justify-center
            rounded-lg
            text-gray-400
            hover:bg-gray-100
          "
          aria-label="More options"
        >
          <MoreHorizontal size={17} />
        </button>

      </div>

      {/* =====================================================
          CONTACT
      ===================================================== */}

      <div className="border-t border-gray-100 px-4 py-3">

        <div className="grid grid-cols-1 gap-2">

          <button
            type="button"
            onClick={handleCall}
            className="
              flex
              min-w-0
              items-center
              gap-2
              text-left
            "
          >

            <Phone
              size={14}
              className="shrink-0 text-[#16A34A]"
            />

            <span className="truncate text-xs font-medium text-gray-600">
              {lead.phone}
            </span>

          </button>

          <a
            href={`mailto:${lead.email}`}
            className="
              flex
              min-w-0
              items-center
              gap-2
            "
          >

            <Mail
              size={14}
              className="shrink-0 text-gray-400"
            />

            <span className="truncate text-xs text-gray-400">
              {lead.email}
            </span>

          </a>

        </div>

      </div>

      {/* =====================================================
          LEAD DETAILS
      ===================================================== */}

      <div className="grid grid-cols-2 gap-4 border-y border-gray-100 p-4">

        <Detail
          icon={Wallet}
          label="Loan Type"
          value={lead.loanType}
        />

        <Detail
          icon={Wallet}
          label="Loan Amount"
          value={lead.amount}
          strong
        />

        <Detail
          icon={UserRound}
          label="Assigned To"
          value={lead.assignedTo}
        />

        <Detail
          icon={CalendarDays}
          label="Follow Up"
          value={lead.followUp}
        />

        <Detail
          label="Source"
          value={lead.source}
        />

      </div>

      {/* =====================================================
          ACTIONS
      ===================================================== */}

      <div className="grid grid-cols-3 gap-2 border-t border-gray-100 bg-[#FCFCFC] p-3">

  {/* CALL */}
  <button
    type="button"
    onClick={handleCall}
    className="
      inline-flex
      h-10
      items-center
      justify-center
      gap-1.5
      rounded-xl
      border
      border-gray-200
      bg-white
      text-xs
      font-semibold
      text-gray-600
      transition
      hover:border-[#16A34A]
      hover:text-[#16A34A]
    "
  >
    <Phone size={14} />
    Call
  </button>

  {/* EDIT */}
  <button
    type="button"
    onClick={handleEdit}
    className="
      inline-flex
      h-10
      items-center
      justify-center
      gap-1.5
      rounded-xl
      border
      border-gray-200
      bg-white
      text-xs
      font-semibold
      text-gray-600
      transition
      hover:border-blue-500
      hover:text-blue-600
    "
  >
    <Edit3 size={14} />
    Edit
  </button>

  {/* VIEW DETAILS */}
  <button
    type="button"
    onClick={handleView}
    className="
      inline-flex
      h-10
      items-center
      justify-center
      gap-1.5
      rounded-xl
      bg-[#16A34A]
      text-xs
      font-semibold
      text-white
      transition
      hover:bg-[#15803D]
    "
  >
    <Eye size={14} />
    View
  </button>

</div>

    </article>
  );
}

/* =========================================================
   DETAIL
========================================================= */

function Detail({
  icon: Icon,
  label,
  value,
  strong = false,
}) {
  return (
    <div className="min-w-0">

      <div className="flex items-center gap-1.5">

        {Icon && (
          <Icon
            size={12}
            className="shrink-0 text-gray-400"
          />
        )}

        <p className="truncate text-[9px] font-semibold uppercase tracking-wide text-gray-400">
          {label}
        </p>

      </div>

      <p
        className={[
          "mt-1 truncate text-xs",
          strong
            ? "font-bold text-[#111111]"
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

function getInitials(name = "") {
  return name
    .trim()
    .split(/\s+/)
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

/* =========================================================
   STATUS
========================================================= */

function LeadStatus({ status }) {
  const statusStyles = {
    New: "bg-blue-50 text-blue-600",
    Contacted: "bg-purple-50 text-purple-600",
    Qualified: "bg-green-50 text-green-600",
    "Follow Up": "bg-amber-50 text-amber-600",
    Lost: "bg-gray-100 text-gray-500",
  };

  return (
    <span
      className={[
        "inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-1 text-[9px] font-semibold",
        statusStyles[status] ||
          "bg-gray-100 text-gray-500",
      ].join(" ")}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {status}
    </span>
  );
}