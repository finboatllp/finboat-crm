import { useMemo, useState, useEffect } from "react";
import {
  Plus,
  Search,
  Eye,
  Edit3,
  Trash2,
  Filter,
  X,
  Phone,
  Mail,
  ChevronLeft,
  ChevronRight,
  Users,
  CheckSquare,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import { useLeads } from "../../context/LeadContext";
import LeadImportExport from "../Leads/LeadImportExport";
export default function LeadList() {
  const navigate = useNavigate();

  const { leads, deleteLead } = useLeads();

  /* =====================================================
     STATES
  ===================================================== */

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [loanTypeFilter, setLoanTypeFilter] = useState("");
  const [sourceFilter, setSourceFilter] = useState("");

  const [selectedLeads, setSelectedLeads] = useState([]);

  const [deleteId, setDeleteId] = useState(null);

  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  /* =====================================================
     FILTER OPTIONS
  ===================================================== */

  const statusOptions = useMemo(() => {
    return [
      ...new Set(
        leads
          .map((lead) => lead.status)
          .filter(Boolean)
      ),
    ];
  }, [leads]);

  const loanTypeOptions = useMemo(() => {
    return [
      ...new Set(
        leads
          .map((lead) => lead.loanType)
          .filter(Boolean)
      ),
    ];
  }, [leads]);

  const sourceOptions = useMemo(() => {
    return [
      ...new Set(
        leads
          .map((lead) => lead.source)
          .filter(Boolean)
      ),
    ];
  }, [leads]);

  /* =====================================================
     FILTER LEADS
  ===================================================== */

  const filteredLeads = useMemo(() => {
    const query = search.trim().toLowerCase();

    return leads.filter((lead) => {
      const matchesSearch =
        !query ||
        String(lead.fullName || "")
          .toLowerCase()
          .includes(query) ||
        String(lead.phone || "")
          .toLowerCase()
          .includes(query) ||
        String(lead.id || "")
          .toLowerCase()
          .includes(query) ||
        String(lead.email || "")
          .toLowerCase()
          .includes(query);

      const matchesStatus =
        !statusFilter ||
        lead.status === statusFilter;

      const matchesLoanType =
        !loanTypeFilter ||
        lead.loanType === loanTypeFilter;

      const matchesSource =
        !sourceFilter ||
        lead.source === sourceFilter;

      return (
        matchesSearch &&
        matchesStatus &&
        matchesLoanType &&
        matchesSource
      );
    });
  }, [
    leads,
    search,
    statusFilter,
    loanTypeFilter,
    sourceFilter,
  ]);

  /* =====================================================
     PAGINATION
  ===================================================== */

  const totalPages = Math.max(
    1,
    Math.ceil(
      filteredLeads.length / pageSize
    )
  );

  const safeCurrentPage = Math.min(
    currentPage,
    totalPages
  );

  const startIndex =
    (safeCurrentPage - 1) * pageSize;

  const paginatedLeads = filteredLeads.slice(
    startIndex,
    startIndex + pageSize
  );

  /* =====================================================
     KEEP PAGE SAFE
  ===================================================== */

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  /* =====================================================
     RESET SELECTION WHEN FILTER/PAGE CHANGES
  ===================================================== */

  useEffect(() => {
    setSelectedLeads((previous) =>
      previous.filter((id) =>
        paginatedLeads.some(
          (lead) => lead.id === id
        )
      )
    );
  }, [
    currentPage,
    pageSize,
    search,
    statusFilter,
    loanTypeFilter,
    sourceFilter,
  ]);

  /* =====================================================
     SEARCH / FILTER HANDLERS
  ===================================================== */

  const handleSearchChange = (value) => {
    setSearch(value);
    setCurrentPage(1);
    setSelectedLeads([]);
  };

  const handleStatusChange = (value) => {
    setStatusFilter(value);
    setCurrentPage(1);
    setSelectedLeads([]);
  };

  const handleLoanTypeChange = (value) => {
    setLoanTypeFilter(value);
    setCurrentPage(1);
    setSelectedLeads([]);
  };

  const handleSourceChange = (value) => {
    setSourceFilter(value);
    setCurrentPage(1);
    setSelectedLeads([]);
  };

  /* =====================================================
     PAGE SIZE
  ===================================================== */

  const handlePageSizeChange = (value) => {
    setPageSize(Number(value));
    setCurrentPage(1);
    setSelectedLeads([]);
  };

  /* =====================================================
     SELECT ALL
  ===================================================== */

  const isAllSelected =
    paginatedLeads.length > 0 &&
    paginatedLeads.every((lead) =>
      selectedLeads.includes(lead.id)
    );

  const isSomeSelected =
    selectedLeads.length > 0 &&
    !isAllSelected;

  const handleSelectAll = (checked) => {
    if (checked) {
      setSelectedLeads((previous) => {
        const currentIds = paginatedLeads.map(
          (lead) => lead.id
        );

        return [
          ...new Set([
            ...previous,
            ...currentIds,
          ]),
        ];
      });
    } else {
      setSelectedLeads((previous) =>
        previous.filter(
          (id) =>
            !paginatedLeads.some(
              (lead) => lead.id === id
            )
        )
      );
    }
  };

  /* =====================================================
     SELECT SINGLE LEAD
  ===================================================== */

  const handleSelectLead = (id) => {
    setSelectedLeads((previous) => {
      if (previous.includes(id)) {
        return previous.filter(
          (leadId) => leadId !== id
        );
      }

      return [...previous, id];
    });
  };

  /* =====================================================
     CLEAR SELECTION
  ===================================================== */

  const clearSelection = () => {
    setSelectedLeads([]);
  };

  /* =====================================================
     BULK DELETE
  ===================================================== */

  const handleBulkDelete = () => {
    if (selectedLeads.length === 0) {
      return;
    }

    selectedLeads.forEach((id) => {
      deleteLead(id);
    });

    setSelectedLeads([]);
  };

  /* =====================================================
     CLEAR FILTERS
  ===================================================== */

  const hasFilters = Boolean(
    search ||
      statusFilter ||
      loanTypeFilter ||
      sourceFilter
  );

  const clearFilters = () => {
    setSearch("");
    setStatusFilter("");
    setLoanTypeFilter("");
    setSourceFilter("");
    setCurrentPage(1);
    setSelectedLeads([]);
  };

  /* =====================================================
     SINGLE DELETE
  ===================================================== */

  const confirmDelete = () => {
    if (!deleteId) return;

    deleteLead(deleteId);

    setDeleteId(null);

    setSelectedLeads((previous) =>
      previous.filter(
        (id) => id !== deleteId
      )
    );
  };

  /* =====================================================
     STATUS STYLE
  ===================================================== */

  const getStatusClass = (status) => {
    switch (
      String(status || "").toLowerCase()
    ) {
      case "new":
        return "bg-blue-50 text-blue-700";

      case "contacted":
        return "bg-yellow-50 text-yellow-700";

      case "qualified":
        return "bg-green-50 text-green-700";

      case "converted":
        return "bg-emerald-50 text-emerald-700";

      case "rejected":
        return "bg-red-50 text-red-700";

      case "lost":
        return "bg-gray-100 text-gray-600";

      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  return (
    <div className="w-full min-w-0">

      {/* =================================================
          HEADER
      ================================================= */}

      <div className="mb-5">

        <div
          className="
            flex
            flex-col
            gap-4
            sm:flex-row
            sm:items-center
            sm:justify-between
          "
        >

          <div>
            <h1
              className="
                text-xl
                font-bold
                text-gray-900
                sm:text-2xl
              "
            >
              Leads
            </h1>

            <p
              className="
                mt-1
                text-xs
                text-gray-500
                sm:text-sm
              "
            >
              Manage and track all your leads.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
  <LeadImportExport leads={leads} />

<button
    type="button"
    onClick={() => navigate("/leads/add")}
    className="
      inline-flex
      h-10
      items-center
      justify-center
      gap-2
      rounded-xl
      bg-[#16A34A]
      px-4
      text-sm
      font-semibold
      text-white
      shadow-sm
      transition
      hover:bg-[#15803D]
    "
  >
    <Plus size={17} />
    Add Lead
  </button>
</div>
</div>
      </div>

      {/* =================================================
          FILTER CARD
      ================================================= */}

      <div
        className="
          mb-5
          rounded-2xl
          border
          border-gray-200
          bg-white
          p-4
          sm:p-5
        "
      >

        <div
          className="
            grid
            grid-cols-1
            gap-3
            md:grid-cols-2
            xl:grid-cols-4
          "
        >

          {/* SEARCH */}

          <div
            className="
              relative
              md:col-span-2
              xl:col-span-1
            "
          >

            <Search
              size={17}
              className="
                pointer-events-none
                absolute
                left-3
                top-1/2
                -translate-y-1/2
                text-gray-400
              "
            />

            <input
              type="text"
              value={search}
              onChange={(e) =>
                handleSearchChange(
                  e.target.value
                )
              }
              placeholder="Search leads..."
              className="
                h-11
                w-full
                rounded-xl
                border
                border-gray-200
                bg-white
                pl-10
                pr-4
                text-sm
                text-gray-700
                outline-none
                transition
                placeholder:text-gray-400
                focus:border-[#16A34A]
                focus:ring-2
                focus:ring-[#16A34A]/10
              "
            />

          </div>

          {/* STATUS */}

          <select
            value={statusFilter}
            onChange={(e) =>
              handleStatusChange(
                e.target.value
              )
            }
            className="
              h-11
              w-full
              rounded-xl
              border
              border-gray-200
              bg-white
              px-4
              text-sm
              text-gray-700
              outline-none
              focus:border-[#16A34A]
            "
          >
            <option value="">
              All Status
            </option>

            {statusOptions.map((status) => (
              <option
                key={status}
                value={status}
              >
                {status}
              </option>
            ))}
          </select>

          {/* LOAN TYPE */}

          <select
            value={loanTypeFilter}
            onChange={(e) =>
              handleLoanTypeChange(
                e.target.value
              )
            }
            className="
              h-11
              w-full
              rounded-xl
              border
              border-gray-200
              bg-white
              px-4
              text-sm
              text-gray-700
              outline-none
              focus:border-[#16A34A]
            "
          >
            <option value="">
              All Loan Types
            </option>

            {loanTypeOptions.map(
              (loanType) => (
                <option
                  key={loanType}
                  value={loanType}
                >
                  {loanType}
                </option>
              )
            )}
          </select>

          {/* SOURCE */}

          <select
            value={sourceFilter}
            onChange={(e) =>
              handleSourceChange(
                e.target.value
              )
            }
            className="
              h-11
              w-full
              rounded-xl
              border
              border-gray-200
              bg-white
              px-4
              text-sm
              text-gray-700
              outline-none
              focus:border-[#16A34A]
            "
          >
            <option value="">
              All Sources
            </option>

            {sourceOptions.map((source) => (
              <option
                key={source}
                value={source}
              >
                {source}
              </option>
            ))}
          </select>

        </div>

        {/* ACTIVE FILTERS */}

        {hasFilters && (
          <div
            className="
              mt-4
              flex
              flex-wrap
              items-center
              gap-2
            "
          >

            <span
              className="
                inline-flex
                items-center
                gap-1.5
                text-xs
                font-semibold
                text-gray-500
              "
            >
              <Filter size={14} />
              Filters active
            </span>

            <button
              type="button"
              onClick={clearFilters}
              className="
                inline-flex
                items-center
                gap-1
                rounded-lg
                bg-gray-100
                px-2.5
                py-1.5
                text-xs
                font-semibold
                text-gray-600
                transition
                hover:bg-gray-200
              "
            >
              <X size={13} />
              Clear
            </button>

          </div>
        )}

      </div>

      {/* =================================================
          BULK ACTIONS
      ================================================= */}

      {selectedLeads.length > 0 && (
        <div
          className="
            mb-5
            flex
            flex-col
            gap-3
            rounded-2xl
            border
            border-[#BBF7D0]
            bg-[#F0FDF4]
            p-4
            sm:flex-row
            sm:items-center
            sm:justify-between
          "
        >

          {/* SELECTED INFO */}

          <div
            className="
              flex
              items-center
              gap-3
            "
          >

            <div
              className="
                flex
                h-9
                w-9
                shrink-0
                items-center
                justify-center
                rounded-lg
                bg-[#16A34A]
                text-white
              "
            >
              <CheckSquare size={17} />
            </div>

            <div>

              <p
                className="
                  text-sm
                  font-bold
                  text-gray-800
                "
              >
                {selectedLeads.length} Lead
                {selectedLeads.length > 1
                  ? "s"
                  : ""}{" "}
                Selected
              </p>

              <p
                className="
                  text-xs
                  text-gray-500
                "
              >
                Choose an action for selected
                leads
              </p>

            </div>

          </div>

          {/* BULK ACTIONS */}

          <div
            className="
              flex
              flex-wrap
              gap-2
            "
          >

            {/* CLEAR */}

            <button
              type="button"
              onClick={clearSelection}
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
                hover:bg-gray-50
              "
            >
              <X size={14} />
              Clear
            </button>

            {/* DELETE */}

            <button
              type="button"
              onClick={handleBulkDelete}
              className="
                inline-flex
                h-9
                items-center
                justify-center
                gap-1.5
                rounded-lg
                bg-red-500
                px-3
                text-xs
                font-semibold
                text-white
                transition
                hover:bg-red-600
              "
            >
              <Trash2 size={14} />
              Delete Selected
            </button>

          </div>

        </div>
      )}

      {/* =================================================
          SUMMARY
      ================================================= */}

      <div
        className="
          mb-4
          flex
          flex-col
          gap-3
          sm:flex-row
          sm:items-center
          sm:justify-between
        "
      >

        <div
          className="
            flex
            items-center
            gap-2
          "
        >

          <div
            className="
              flex
              h-8
              w-8
              items-center
              justify-center
              rounded-lg
              bg-[#F0FDF4]
              text-[#16A34A]
            "
          >
            <Users size={16} />
          </div>

          <p
            className="
              text-sm
              font-semibold
              text-gray-700
            "
          >
            {filteredLeads.length} Leads
          </p>

        </div>

        <div
          className="
            flex
            items-center
            gap-3
          "
        >

          {filteredLeads.length > 0 && (
            <p
              className="
                hidden
                text-xs
                text-gray-400
                sm:block
              "
            >
              Showing {startIndex + 1}–
              {Math.min(
                startIndex + pageSize,
                filteredLeads.length
              )}
            </p>
          )}

          <select
            value={pageSize}
            onChange={(e) =>
              handlePageSizeChange(
                e.target.value
              )
            }
            className="
              h-9
              rounded-lg
              border
              border-gray-200
              bg-white
              px-3
              text-xs
              font-semibold
              text-gray-600
              outline-none
              focus:border-[#16A34A]
            "
          >
            <option value={5}>
              5 / page
            </option>

            <option value={10}>
              10 / page
            </option>

            <option value={20}>
              20 / page
            </option>

            <option value={50}>
              50 / page
            </option>
          </select>

        </div>

      </div>

      {/* =================================================
          DESKTOP TABLE
      ================================================= */}

      <div
        className="
          hidden
          overflow-hidden
          rounded-2xl
          border
          border-gray-200
          bg-white
          md:block
        "
      >

        {paginatedLeads.length > 0 ? (
          <div className="overflow-x-auto">

            <table
              className="
                w-full
                min-w-[950px]
              "
            >

              {/* TABLE HEADER */}

              <thead>

                <tr
                  className="
                    border-b
                    border-gray-100
                    bg-gray-50
                  "
                >

                  {/* SELECT ALL */}

                  <th
                    className="
                      w-12
                      px-4
                      py-3
                      text-left
                    "
                  >
                    <input
                      type="checkbox"
                      checked={isAllSelected}
                      ref={(element) => {
                        if (element) {
                          element.indeterminate =
                            isSomeSelected;
                        }
                      }}
                      onChange={(e) =>
                        handleSelectAll(
                          e.target.checked
                        )
                      }
                      className="
                        h-4
                        w-4
                        cursor-pointer
                        rounded
                        border-gray-300
                        text-[#16A34A]
                        focus:ring-[#16A34A]
                      "
                    />
                  </th>

                  <th
                    className="
                      px-5
                      py-3
                      text-left
                      text-[11px]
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
                      px-5
                      py-3
                      text-left
                      text-[11px]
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
                      px-5
                      py-3
                      text-left
                      text-[11px]
                      font-bold
                      uppercase
                      tracking-wide
                      text-gray-400
                    "
                  >
                    Loan
                  </th>

                  <th
                    className="
                      px-5
                      py-3
                      text-left
                      text-[11px]
                      font-bold
                      uppercase
                      tracking-wide
                      text-gray-400
                    "
                  >
                    Source
                  </th>

                  <th
                    className="
                      px-5
                      py-3
                      text-left
                      text-[11px]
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
                      px-5
                      py-3
                      text-right
                      text-[11px]
                      font-bold
                      uppercase
                      tracking-wide
                      text-gray-400
                    "
                  >
                    Actions
                  </th>

                </tr>

              </thead>

              {/* TABLE BODY */}

              <tbody>

                {paginatedLeads.map((lead) => (

                  <tr
                    key={lead.id}
                    className="
                      border-b
                      border-gray-100
                      transition
                      last:border-0
                      hover:bg-gray-50
                    "
                  >

                    {/* CHECKBOX */}

                    <td
                      className="
                        w-12
                        px-4
                        py-4
                      "
                    >
                      <input
                        type="checkbox"
                        checked={selectedLeads.includes(
                          lead.id
                        )}
                        onChange={() =>
                          handleSelectLead(
                            lead.id
                          )
                        }
                        className="
                          h-4
                          w-4
                          cursor-pointer
                          rounded
                          border-gray-300
                          text-[#16A34A]
                          focus:ring-[#16A34A]
                        "
                      />
                    </td>

                    {/* LEAD */}

                    <td className="px-5 py-4">

                      <div
                        className="
                          flex
                          items-center
                          gap-3
                        "
                      >

                        <Avatar
                          name={lead.fullName}
                        />

                        <div
                          className="
                            min-w-0
                          "
                        >

                          <p
                            className="
                              truncate
                              text-sm
                              font-bold
                              text-gray-800
                            "
                          >
                            {lead.fullName}
                          </p>

                          <p
                            className="
                              mt-0.5
                              text-xs
                              text-gray-400
                            "
                          >
                            {lead.id}
                          </p>

                        </div>

                      </div>

                    </td>

                    {/* CONTACT */}

                    <td className="px-5 py-4">

                      <div
                        className="
                          space-y-1
                        "
                      >

                        <p
                          className="
                            text-xs
                            text-gray-600
                          "
                        >
                          {lead.phone || "—"}
                        </p>

                        <p
                          className="
                            max-w-[180px]
                            truncate
                            text-xs
                            text-gray-400
                          "
                        >
                          {lead.email || "—"}
                        </p>

                      </div>

                    </td>

                    {/* LOAN */}

                    <td className="px-5 py-4">

                      <p
                        className="
                          text-xs
                          font-semibold
                          text-gray-700
                        "
                      >
                        {lead.loanType || "—"}
                      </p>

                      <p
                        className="
                          mt-1
                          text-xs
                          text-gray-400
                        "
                      >
                        {lead.loanAmount || "—"}
                      </p>

                    </td>

                    {/* SOURCE */}

                    <td className="px-5 py-4">

                      <span
                        className="
                          text-xs
                          text-gray-600
                        "
                      >
                        {lead.source || "—"}
                      </span>

                    </td>

                    {/* STATUS */}

                    <td className="px-5 py-4">

                      <span
                        className={`
                          inline-flex
                          rounded-full
                          px-2.5
                          py-1
                          text-[11px]
                          font-bold
                          ${getStatusClass(
                            lead.status
                          )}
                        `}
                      >
                        {lead.status || "New"}
                      </span>

                    </td>

                    {/* ACTIONS */}

                    <td className="px-5 py-4">

                      <div
                        className="
                          flex
                          justify-end
                          gap-1
                        "
                      >

                        {/* VIEW */}

                        <ActionButton
                          title="View"
                          onClick={() =>
                            navigate(
                              `/leads/${lead.id}`
                            )
                          }
                        >
                          <Eye size={16} />
                        </ActionButton>

                        {/* EDIT */}

                        <ActionButton
                          title="Edit"
                          onClick={() =>
                            navigate(
                              `/leads/${lead.id}/edit`
                            )
                          }
                        >
                          <Edit3 size={16} />
                        </ActionButton>

                        {/* DELETE */}

                        <ActionButton
                          title="Delete"
                          danger
                          onClick={() =>
                            setDeleteId(
                              lead.id
                            )
                          }
                        >
                          <Trash2 size={16} />
                        </ActionButton>

                      </div>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>
        ) : (

          <EmptyState
            hasFilters={hasFilters}
            onClear={clearFilters}
            onAdd={() =>
              navigate("/leads/add")
            }
          />

        )}

      </div>

      {/* =================================================
          MOBILE CARDS
      ================================================= */}

      <div
        className="
          space-y-3
          md:hidden
        "
      >

        {paginatedLeads.length > 0 ? (

          paginatedLeads.map((lead) => (

            <MobileLeadCard
              key={lead.id}
              lead={lead}
              selected={selectedLeads.includes(
                lead.id
              )}
              statusClass={getStatusClass(
                lead.status
              )}
              onSelect={() =>
                handleSelectLead(
                  lead.id
                )
              }
              onView={() =>
                navigate(
                  `/leads/${lead.id}`
                )
              }
              onEdit={() =>
                navigate(
                  `/leads/${lead.id}/edit`
                )
              }
              onDelete={() =>
                setDeleteId(
                  lead.id
                )
              }
            />

          ))

        ) : (

          <EmptyState
            hasFilters={hasFilters}
            onClear={clearFilters}
            onAdd={() =>
              navigate("/leads/add")
            }
          />

        )}

      </div>

      {/* =================================================
          MOBILE SELECT ALL
      ================================================= */}

      {paginatedLeads.length > 0 && (
        <div
          className="
            mt-3
            flex
            items-center
            justify-between
            rounded-xl
            border
            border-gray-200
            bg-white
            px-4
            py-3
            md:hidden
          "
        >

          <label
            className="
              flex
              cursor-pointer
              items-center
              gap-2
            "
          >

            <input
              type="checkbox"
              checked={isAllSelected}
              ref={(element) => {
                if (element) {
                  element.indeterminate =
                    isSomeSelected;
                }
              }}
              onChange={(e) =>
                handleSelectAll(
                  e.target.checked
                )
              }
              className="
                h-4
                w-4
                rounded
                border-gray-300
                text-[#16A34A]
                focus:ring-[#16A34A]
              "
            />

            <span
              className="
                text-xs
                font-semibold
                text-gray-600
              "
            >
              Select all on page
            </span>

          </label>

          {selectedLeads.length > 0 && (
            <span
              className="
                text-xs
                font-semibold
                text-[#16A34A]
              "
            >
              {selectedLeads.length} selected
            </span>
          )}

        </div>
      )}

      {/* =================================================
          PAGINATION
      ================================================= */}

      {filteredLeads.length > 0 && (
        <div
          className="
            mt-4
            flex
            flex-col
            gap-3
            sm:flex-row
            sm:items-center
            sm:justify-between
          "
        >

          <p
            className="
              text-xs
              text-gray-400
            "
          >
            Page {safeCurrentPage} of{" "}
            {totalPages}
          </p>

          <div
            className="
              flex
              items-center
              gap-2
            "
          >

            {/* PREVIOUS */}

            <button
              type="button"
              disabled={
                safeCurrentPage === 1
              }
              onClick={() =>
                setCurrentPage(
                  (page) =>
                    Math.max(
                      1,
                      page - 1
                    )
                )
              }
              className="
                inline-flex
                h-9
                w-9
                items-center
                justify-center
                rounded-lg
                border
                border-gray-200
                bg-white
                text-gray-500
                transition
                hover:border-[#16A34A]
                hover:text-[#16A34A]
                disabled:cursor-not-allowed
                disabled:opacity-40
              "
            >
              <ChevronLeft size={16} />
            </button>

            {/* NEXT */}

            <button
              type="button"
              disabled={
                safeCurrentPage ===
                totalPages
              }
              onClick={() =>
                setCurrentPage(
                  (page) =>
                    Math.min(
                      totalPages,
                      page + 1
                    )
                )
              }
              className="
                inline-flex
                h-9
                w-9
                items-center
                justify-center
                rounded-lg
                border
                border-gray-200
                bg-white
                text-gray-500
                transition
                hover:border-[#16A34A]
                hover:text-[#16A34A]
                disabled:cursor-not-allowed
                disabled:opacity-40
              "
            >
              <ChevronRight size={16} />
            </button>

          </div>

        </div>
      )}

      {/* =================================================
          DELETE MODAL
      ================================================= */}

      {deleteId && (
        <DeleteModal
          onClose={() =>
            setDeleteId(null)
          }
          onConfirm={
            confirmDelete
          }
        />
      )}

    </div>
  );
}

/* =========================================================
   AVATAR
========================================================= */

function Avatar({ name }) {
  return (
    <div
      className="
        flex
        h-10
        w-10
        shrink-0
        items-center
        justify-center
        rounded-full
        bg-[#DCFCE7]
        text-xs
        font-bold
        text-[#15803D]
      "
    >
      {getInitials(name)}
    </div>
  );
}

/* =========================================================
   MOBILE LEAD CARD
========================================================= */

function MobileLeadCard({
  lead,
  selected,
  statusClass,
  onSelect,
  onView,
  onEdit,
  onDelete,
}) {
  return (
    <div
      className={`
        rounded-2xl
        border
        bg-white
        p-4
        transition
        ${
          selected
            ? "border-[#16A34A] bg-[#F0FDF4]"
            : "border-gray-200"
        }
      `}
    >

      <div
        className="
          flex
          items-start
          gap-3
        "
      >

        {/* CHECKBOX */}

        <div className="pt-1">

          <input
            type="checkbox"
            checked={selected}
            onChange={onSelect}
            className="
              h-4
              w-4
              cursor-pointer
              rounded
              border-gray-300
              text-[#16A34A]
              focus:ring-[#16A34A]
            "
          />

        </div>

        {/* AVATAR */}

        <Avatar
          name={lead.fullName}
        />

        <div
          className="
            min-w-0
            flex-1
          "
        >

          {/* TOP */}

          <div
            className="
              flex
              flex-wrap
              items-center
              justify-between
              gap-2
            "
          >

            <div className="min-w-0">

              <h3
                className="
                  truncate
                  text-sm
                  font-bold
                  text-gray-800
                "
              >
                {lead.fullName}
              </h3>

              <p
                className="
                  mt-0.5
                  text-xs
                  text-gray-400
                "
              >
                {lead.id}
              </p>

            </div>

            <span
              className={`
                rounded-full
                px-2.5
                py-1
                text-[10px]
                font-bold
                ${statusClass}
              `}
            >
              {lead.status || "New"}
            </span>

          </div>

          {/* CONTACT */}

          <div
            className="
              mt-4
              space-y-2
            "
          >

            <div
              className="
                flex
                items-center
                gap-2
                text-xs
                text-gray-600
              "
            >

              <Phone
                size={14}
                className="
                  shrink-0
                  text-gray-400
                "
              />

              <span>
                {lead.phone || "—"}
              </span>

            </div>

            <div
              className="
                flex
                items-center
                gap-2
                text-xs
                text-gray-600
              "
            >

              <Mail
                size={14}
                className="
                  shrink-0
                  text-gray-400
                "
              />

              <span
                className="
                  truncate
                "
              >
                {lead.email || "—"}
              </span>

            </div>

          </div>

          {/* LOAN */}

          <div
            className="
              mt-4
              grid
              grid-cols-2
              gap-2
            "
          >

            <div
              className="
                rounded-xl
                bg-gray-50
                p-3
              "
            >

              <p
                className="
                  text-[10px]
                  font-semibold
                  uppercase
                  tracking-wide
                  text-gray-400
                "
              >
                Loan
              </p>

              <p
                className="
                  mt-1
                  truncate
                  text-xs
                  font-semibold
                  text-gray-700
                "
              >
                {lead.loanType || "—"}
              </p>

            </div>

            <div
              className="
                rounded-xl
                bg-gray-50
                p-3
              "
            >

              <p
                className="
                  text-[10px]
                  font-semibold
                  uppercase
                  tracking-wide
                  text-gray-400
                "
              >
                Amount
              </p>

              <p
                className="
                  mt-1
                  truncate
                  text-xs
                  font-semibold
                  text-gray-700
                "
              >
                {lead.loanAmount || "—"}
              </p>

            </div>

          </div>

          {/* ACTIONS */}

          <div
            className="
              mt-4
              grid
              grid-cols-3
              gap-2
            "
          >

            {/* VIEW */}

            <button
              type="button"
              onClick={onView}
              className="
                inline-flex
                h-9
                items-center
                justify-center
                gap-1
                rounded-lg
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
              <Eye size={14} />
              View
            </button>

            {/* EDIT */}

            <button
              type="button"
              onClick={onEdit}
              className="
                inline-flex
                h-9
                items-center
                justify-center
                gap-1
                rounded-lg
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
              <Edit3 size={14} />
              Edit
            </button>

            {/* DELETE */}

            <button
              type="button"
              onClick={onDelete}
              className="
                inline-flex
                h-9
                items-center
                justify-center
                gap-1
                rounded-lg
                border
                border-red-100
                bg-red-50
                text-xs
                font-semibold
                text-red-600
                transition
                hover:bg-red-100
              "
            >
              <Trash2 size={14} />
              Delete
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}

/* =========================================================
   ACTION BUTTON
========================================================= */

function ActionButton({
  children,
  onClick,
  title,
  danger = false,
}) {
  return (
    <button
      type="button"
      title={title}
      onClick={onClick}
      className={`
        flex
        h-8
        w-8
        items-center
        justify-center
        rounded-lg
        transition
        ${
          danger
            ? "text-red-500 hover:bg-red-50"
            : "text-gray-400 hover:bg-[#F0FDF4] hover:text-[#16A34A]"
        }
      `}
    >
      {children}
    </button>
  );
}

/* =========================================================
   EMPTY STATE
========================================================= */

function EmptyState({
  hasFilters,
  onClear,
  onAdd,
}) {
  return (
    <div
      className="
        flex
        min-h-[280px]
        flex-col
        items-center
        justify-center
        px-5
        text-center
      "
    >

      <div
        className="
          flex
          h-14
          w-14
          items-center
          justify-center
          rounded-full
          bg-gray-100
          text-gray-400
        "
      >
        <Users size={24} />
      </div>

      <h3
        className="
          mt-4
          text-base
          font-bold
          text-gray-800
        "
      >
        No leads found
      </h3>

      <p
        className="
          mt-1
          max-w-sm
          text-xs
          leading-5
          text-gray-400
        "
      >
        {hasFilters
          ? "Try changing your search or filters."
          : "Start by adding your first lead."}
      </p>

      <div
        className="
          mt-4
          flex
          flex-wrap
          justify-center
          gap-2
        "
      >

        {hasFilters && (
          <button
            type="button"
            onClick={onClear}
            className="
              h-9
              rounded-lg
              border
              border-gray-200
              bg-white
              px-4
              text-xs
              font-semibold
              text-gray-600
              transition
              hover:bg-gray-50
            "
          >
            Clear Filters
          </button>
        )}

        {!hasFilters && (
          <button
            type="button"
            onClick={onAdd}
            className="
              inline-flex
              h-9
              items-center
              gap-1.5
              rounded-lg
              bg-[#16A34A]
              px-4
              text-xs
              font-semibold
              text-white
              transition
              hover:bg-[#15803D]
            "
          >
            <Plus size={14} />
            Add Lead
          </button>
        )}

      </div>

    </div>
  );
}

/* =========================================================
   DELETE MODAL
========================================================= */

function DeleteModal({
  onClose,
  onConfirm,
}) {
  return (
    <div
      className="
        fixed
        inset-0
        z-50
        flex
        items-center
        justify-center
        bg-black/40
        px-4
      "
    >

      <div
        className="
          w-full
          max-w-md
          rounded-2xl
          bg-white
          p-5
          shadow-xl
          sm:p-6
        "
      >

        {/* ICON */}

        <div
          className="
            flex
            h-11
            w-11
            items-center
            justify-center
            rounded-full
            bg-red-50
            text-red-500
          "
        >
          <Trash2 size={20} />
        </div>

        {/* TITLE */}

        <h2
          className="
            mt-4
            text-lg
            font-bold
            text-gray-900
          "
        >
          Delete Lead?
        </h2>

        {/* DESCRIPTION */}

        <p
          className="
            mt-2
            text-sm
            leading-6
            text-gray-500
          "
        >
          This lead will be removed from the
          current lead list. This action cannot
          be undone.
        </p>

        {/* BUTTONS */}

        <div
          className="
            mt-5
            flex
            flex-col-reverse
            gap-2
            sm:flex-row
            sm:justify-end
          "
        >

          <button
            type="button"
            onClick={onClose}
            className="
              h-10
              rounded-xl
              border
              border-gray-200
              bg-white
              px-5
              text-sm
              font-semibold
              text-gray-600
              transition
              hover:bg-gray-50
            "
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={onConfirm}
            className="
              h-10
              rounded-xl
              bg-red-500
              px-5
              text-sm
              font-semibold
              text-white
              transition
              hover:bg-red-600
            "
          >
            Delete Lead
          </button>

        </div>

      </div>

    </div>
  );
}

/* =========================================================
   INITIALS
========================================================= */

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