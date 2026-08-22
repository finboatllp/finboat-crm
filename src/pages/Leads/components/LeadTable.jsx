import { useState } from "react";
import {
  Edit3,
  Eye,
  Phone,
  Trash2,
  UserRound,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import DropdownMenu from "../../../components/common/DropdownMenu";
import ConfirmModal from "../../../components/common/ConfirmModal";
import StatusDropdown from "../../../components/common/StatusDropdown";
export default function LeadTable({ leads = [] }) {
  const navigate = useNavigate();

  const [deleteLead, setDeleteLead] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  // VIEW LEAD


  const handleView = (lead) => {
    navigate(`/leads/${lead.id}`);
  };

  // EDIT LEAD


  const handleEdit = (lead) => {
    navigate(`/leads/${lead.id}/edit`);
  };

  // CALL LEAD

  const handleCall = (lead) => {
    if (!lead?.phone) return;

    window.location.href = `tel:${lead.phone}`;
  };
  // DELETE CLICK

  const handleDeleteClick = (lead) => {
    setDeleteLead(lead);
  };

  // --------------------------------------------------
  // DELETE CONFIRM
  // --------------------------------------------------

  const handleDeleteConfirm = () => {
    if (!deleteLead) return;

    setDeleteLoading(true);


    setTimeout(() => {
      console.log("Deleted lead:", deleteLead.id);

      setDeleteLoading(false);
      setDeleteLead(null);
    }, 700);
  };

  // DELETE CANCEL


  const handleDeleteCancel = () => {
    if (deleteLoading) return;

    setDeleteLead(null);
  };

  // --------------------------------------------------
  // STATUS STYLE
  // --------------------------------------------------

  const getStatusStyle = (status) => {
    const normalizedStatus = String(status || "")
      .toLowerCase()
      .trim();

    if (
      normalizedStatus === "active" ||
      normalizedStatus === "converted" ||
      normalizedStatus === "qualified"
    ) {
      return {
        wrapper:
          "bg-[#DCFCE7] text-[#15803D]",
        dot: "bg-[#16A34A]",
      };
    }

    if (
      normalizedStatus === "pending" ||
      normalizedStatus === "follow up" ||
      normalizedStatus === "follow-up" ||
      normalizedStatus === "contacted"
    ) {
      return {
        wrapper:
          "bg-[#FEF9C3] text-[#A16207]",
        dot: "bg-[#EAB308]",
      };
    }

    if (
      normalizedStatus === "lost" ||
      normalizedStatus === "inactive" ||
      normalizedStatus === "rejected"
    ) {
      return {
        wrapper:
          "bg-gray-100 text-gray-500",
        dot: "bg-gray-400",
      };
    }

    return {
      wrapper:
        "bg-gray-100 text-gray-600",
      dot: "bg-gray-400",
    };
  };

  // --------------------------------------------------
  // FORMAT AMOUNT
  // --------------------------------------------------

  const formatAmount = (amount) => {
    if (
      amount === null ||
      amount === undefined ||
      amount === ""
    ) {
      return "—";
    }

    if (typeof amount === "number") {
      return `₹${amount.toLocaleString("en-IN")}`;
    }

    return String(amount).startsWith("₹")
      ? amount
      : `₹${amount}`;
  };

  // --------------------------------------------------
  // EMPTY STATE
  // --------------------------------------------------

  if (!leads.length) {
    return (
      <div className="rounded-2xl border border-gray-200 bg-white">
        <div className="flex min-h-[320px] flex-col items-center justify-center px-6 text-center">

          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F0FDF4] text-[#16A34A]">
            <UserRound size={24} />
          </div>

          <h3 className="mt-4 text-base font-bold text-gray-900">
            No leads found
          </h3>

          <p className="mt-1 max-w-sm text-sm text-gray-500">
            No leads match your current search or filters.
            Try changing your filters or add a new lead.
          </p>

        </div>
      </div>
    );
  }

  return (
    <>
      {/* ==================================================
          DESKTOP TABLE
      ================================================== */}

      <div className="hidden overflow-hidden rounded-2xl border border-gray-200 bg-white md:block">

        {/* TABLE HEADER */}

        <div className="border-b border-gray-100 px-6 py-5">
          <div className="flex items-center justify-between">

            <div>
              <h2 className="text-base font-bold text-gray-900">
                Lead List
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                All registered leads
              </p>
            </div>

            <div className="rounded-full bg-[#F0FDF4] px-3 py-1.5 text-xs font-semibold text-[#15803D]">
              {leads.length}{" "}
              {leads.length === 1 ? "Lead" : "Leads"}
            </div>

          </div>
        </div>

        {/* TABLE SCROLL */}

        <div className="w-full overflow-x-auto">

          <table className="w-full min-w-[1050px] border-collapse">

            {/* HEADER */}

            <thead>
              <tr className="border-b border-gray-100 bg-[#FAFAFA]">

                <th
                  className="
                    px-6
                    py-4
                    text-left
                    text-xs
                    font-bold
                    uppercase
                    tracking-wide
                    text-gray-400
                  "
                >
                  Lead
                </th>

                <th
                  className="
                    px-6
                    py-4
                    text-left
                    text-xs
                    font-bold
                    uppercase
                    tracking-wide
                    text-gray-400
                  "
                >
                  Contact
                </th>

                <th
                  className="
                    px-6
                    py-4
                    text-left
                    text-xs
                    font-bold
                    uppercase
                    tracking-wide
                    text-gray-400
                  "
                >
                  Loan Type
                </th>

                <th
                  className="
                    px-6
                    py-4
                    text-left
                    text-xs
                    font-bold
                    uppercase
                    tracking-wide
                    text-gray-400
                  "
                >
                  Loan Amount
                </th>

                <th
                  className="
                    px-6
                    py-4
                    text-left
                    text-xs
                    font-bold
                    uppercase
                    tracking-wide
                    text-gray-400
                  "
                >
                  Assigned To
                </th>

                <th
                  className="
                    px-6
                    py-4
                    text-left
                    text-xs
                    font-bold
                    uppercase
                    tracking-wide
                    text-gray-400
                  "
                >
                  Status
                </th>

                <th
                  className="
                    w-20
                    px-6
                    py-4
                    text-right
                    text-xs
                    font-bold
                    uppercase
                    tracking-wide
                    text-gray-400
                  "
                >
                  Action
                </th>

              </tr>
            </thead>

            {/* BODY */}

            <tbody>

              {leads.map((lead, index) => {
                const statusStyle = getStatusStyle(
                  lead.status
                );

                return (
                  <tr
                    key={lead.id || index}
                    className="
                      border-b
                      border-gray-100
                      transition
                      last:border-b-0
                      hover:bg-[#FCFFFD]
                    "
                  >

                    {/* --------------------------------
                        LEAD
                    -------------------------------- */}

                    <td className="px-6 py-5">

                      <div className="flex items-center gap-3">

                        {/* AVATAR */}

                        <div
                          className="
                            flex
                            h-11
                            w-11
                            shrink-0
                            items-center
                            justify-center
                            rounded-full
                            bg-[#ECFDF3]
                            text-sm
                            font-bold
                            text-[#15803D]
                          "
                        >
                          {getInitials(
                            lead.fullName ||
                            lead.name ||
                            "Lead"
                          )}
                        </div>

                        {/* NAME */}

                        <div className="min-w-0">

                          <button
                            type="button"
                            onClick={() =>
                              handleView(lead)
                            }
                            className="
                              block
                              max-w-[190px]
                              truncate
                              text-left
                              text-sm
                              font-bold
                              text-gray-900
                              hover:text-[#16A34A]
                            "
                          >
                            {lead.fullName ||
                              lead.name ||
                              "Unnamed Lead"}
                          </button>

                          <p className="mt-1 text-xs text-gray-400">
                            {lead.id || "—"}
                          </p>

                        </div>

                      </div>

                    </td>

                    {/* --------------------------------
                        CONTACT
                    -------------------------------- */}

                    <td className="px-6 py-5">

                      <div className="min-w-[180px]">

                        <p className="text-sm font-medium text-gray-600">
                          {lead.phone || "—"}
                        </p>

                        <p className="mt-1 max-w-[220px] truncate text-xs text-gray-400">
                          {lead.email || "No email"}
                        </p>

                      </div>

                    </td>

                    {/* --------------------------------
                        LOAN TYPE
                    -------------------------------- */}

                    <td className="px-6 py-5">

                      <p className="whitespace-nowrap text-sm font-semibold text-gray-700">
                        {lead.loanType ||
                          lead.loan_type ||
                          "—"}
                      </p>

                    </td>

                    {/* --------------------------------
                        LOAN AMOUNT
                    -------------------------------- */}

                    <td className="px-6 py-5">

                      <p className="whitespace-nowrap text-sm font-bold text-gray-900">
                        {formatAmount(
                          lead.loanAmount ??
                            lead.loan_amount
                        )}
                      </p>

                    </td>

                    {/* --------------------------------
                        ASSIGNED TO
                    -------------------------------- */}

                    <td className="px-6 py-5">

                      <p className="whitespace-nowrap text-sm font-medium text-gray-600">
                        {lead.assignedTo ||
                          lead.assigned_to ||
                          "Unassigned"}
                      </p>

                    </td>

                    {/* --------------------------------
                        STATUS
                    -------------------------------- */}

                   <td className="px-6 py-5">

  <StatusDropdown
    value={lead.status}
    onChange={(newStatus) => {
      console.log(
        "Lead:",
        lead.id,
        "New Status:",
        newStatus
      );
    }}
  />

</td>

                    {/* --------------------------------
                        ACTION
                    -------------------------------- */}

                    <td className="px-6 py-5">

                      <div className="flex justify-end">

                        <DropdownMenu
                          items={[
                            {
                              label: "View Details",
                              icon: Eye,
                              onClick: () =>
                                handleView(lead),
                            },
                            {
                              label: "Edit Lead",
                              icon: Edit3,
                              onClick: () =>
                                handleEdit(lead),
                            },
                            {
                              label: "Call Lead",
                              icon: Phone,
                              onClick: () =>
                                handleCall(lead),
                            },
                            {
                              label: "Delete Lead",
                              icon: Trash2,
                              danger: true,
                              onClick: () =>
                                handleDeleteClick(
                                  lead
                                ),
                            },
                          ]}
                        />

                      </div>

                    </td>

                  </tr>
                );
              })}

            </tbody>

          </table>

        </div>
      </div>

      {/* ==================================================
          DELETE CONFIRMATION MODAL
      ================================================== */}

      <ConfirmModal
        open={Boolean(deleteLead)}
        title="Delete Lead?"
        message={
          deleteLead
            ? `Are you sure you want to delete ${
                deleteLead.fullName ||
                deleteLead.name ||
                "this lead"
              }? This action cannot be undone.`
            : ""
        }
        confirmText="Delete Lead"
        cancelText="Cancel"
        onConfirm={handleDeleteConfirm}
        onCancel={handleDeleteCancel}
        loading={deleteLoading}
      />
    </>
  );
}

// ======================================================
// GET INITIALS
// ======================================================

function getInitials(name) {
  if (!name) return "LD";

  const words = String(name)
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  if (words.length === 1) {
    return words[0]
      .substring(0, 2)
      .toUpperCase();
  }

  return (
    words[0][0] +
    words[words.length - 1][0]
  ).toUpperCase();
}