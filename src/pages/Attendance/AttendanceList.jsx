import { useMemo, useState } from "react";
import {
  Plus,
  Search,
  Eye,
  Edit,
  Trash2,
  CalendarDays,
  Clock3,
  Users,
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAttendance } from "../../context/AttendanceContext";

export default function AttendanceList() {
  const navigate = useNavigate();

  const {
    attendance = [],
    deleteAttendance,
  } = useAttendance();

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] =
    useState("All");

  const [dateFilter, setDateFilter] =
    useState("");

  const [currentPage, setCurrentPage] =
    useState(1);

  const [deleteId, setDeleteId] =
    useState(null);

  const itemsPerPage = 10;

  /* =====================================================
     SAFE ATTENDANCE ARRAY
  ===================================================== */

  const attendanceList = Array.isArray(attendance)
    ? attendance
    : [];

  /* =====================================================
     FILTER DATA
  ===================================================== */

  const filteredAttendance = useMemo(() => {
    const searchValue = search
      .trim()
      .toLowerCase();

    return attendanceList.filter((item) => {
      const employeeName =
        item.employeeName ||
        item.fullName ||
        item.name ||
        "";

      const employeeId =
        item.employeeId ||
        item.employeeCode ||
        "";

      const status =
        item.status || "";

      const date =
        item.date ||
        item.attendanceDate ||
        "";

      const matchesSearch =
        !searchValue ||
        String(employeeName)
          .toLowerCase()
          .includes(searchValue) ||
        String(employeeId)
          .toLowerCase()
          .includes(searchValue);

      const matchesStatus =
        statusFilter === "All" ||
        String(status).toLowerCase() ===
          statusFilter.toLowerCase();

      const matchesDate =
        !dateFilter ||
        String(date) === String(dateFilter);

      return (
        matchesSearch &&
        matchesStatus &&
        matchesDate
      );
    });
  }, [
    attendanceList,
    search,
    statusFilter,
    dateFilter,
  ]);

  /* =====================================================
     PAGINATION
  ===================================================== */

  const totalPages = Math.max(
    1,
    Math.ceil(
      filteredAttendance.length /
        itemsPerPage
    )
  );

  const safePage = Math.min(
    currentPage,
    totalPages
  );

  const startIndex =
    (safePage - 1) * itemsPerPage;

  const currentAttendance =
    filteredAttendance.slice(
      startIndex,
      startIndex + itemsPerPage
    );

  /* =====================================================
     SEARCH
  ===================================================== */

  const handleSearch = (event) => {
    setSearch(event.target.value);
    setCurrentPage(1);
  };

  /* =====================================================
     STATUS FILTER
  ===================================================== */

  const handleStatusFilter = (event) => {
    setStatusFilter(event.target.value);
    setCurrentPage(1);
  };

  /* =====================================================
     DATE FILTER
  ===================================================== */

  const handleDateFilter = (event) => {
    setDateFilter(event.target.value);
    setCurrentPage(1);
  };

  /* =====================================================
     CLEAR FILTERS
  ===================================================== */

  const clearFilters = () => {
    setSearch("");
    setStatusFilter("All");
    setDateFilter("");
    setCurrentPage(1);
  };

  const hasFilters =
    search ||
    statusFilter !== "All" ||
    dateFilter;

  /* =====================================================
     DELETE
  ===================================================== */

  const handleDelete = () => {
    if (!deleteId) return;

    if (
      typeof deleteAttendance ===
      "function"
    ) {
      deleteAttendance(deleteId);
    }

    setDeleteId(null);

    const newTotal =
      filteredAttendance.length - 1;

    const newTotalPages = Math.max(
      1,
      Math.ceil(
        newTotal / itemsPerPage
      )
    );

    if (currentPage > newTotalPages) {
      setCurrentPage(newTotalPages);
    }
  };

  /* =====================================================
     STATUS CLASS
  ===================================================== */

  const getStatusClass = (status) => {
    switch (
      String(status || "").toLowerCase()
    ) {
      case "present":
        return "bg-green-50 text-green-700";

      case "absent":
        return "bg-red-50 text-red-700";

      case "late":
        return "bg-yellow-50 text-yellow-700";

      case "half day":
        return "bg-orange-50 text-orange-700";

      case "leave":
        return "bg-blue-50 text-blue-700";

      case "holiday":
        return "bg-purple-50 text-purple-700";

      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  /* =====================================================
     FORMAT DATE
  ===================================================== */

  const formatDate = (value) => {
    if (!value) return "—";

    const parsedDate = new Date(value);

    if (
      Number.isNaN(
        parsedDate.getTime()
      )
    ) {
      return value;
    }

    return parsedDate.toLocaleDateString(
      "en-IN",
      {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }
    );
  };

  /* =====================================================
     PAGE CHANGE
  ===================================================== */

  const goToPage = (page) => {
    if (
      page < 1 ||
      page > totalPages
    ) {
      return;
    }

    setCurrentPage(page);
  };

  return (
    <div className="w-full min-w-0">

      {/* =================================================
          HEADER
      ================================================= */}

      <div
        className="
          mb-6
          flex
          flex-col
          gap-4
          xl:flex-row
          xl:items-center
          xl:justify-between
        "
      >

        {/* LEFT */}

        <div>

          <h1
            className="
              text-xl
              font-bold
              text-gray-900
              sm:text-2xl
            "
          >
            Attendance
          </h1>

          <p
            className="
              mt-1
              text-xs
              text-gray-500
              sm:text-sm
            "
          >
            Manage and track employee
            attendance records.
          </p>

        </div>

        {/* ADD BUTTON */}

        <button
          type="button"
          onClick={() =>
            navigate("/attendance/add")
          }
          className="
            inline-flex
            h-11
            w-full
            items-center
            justify-center
            gap-2
            rounded-xl
            bg-[#16A34A]
            px-5
            text-sm
            font-semibold
            text-white
            shadow-sm
            transition
            hover:bg-[#15803D]
            sm:w-auto
          "
        >
          <Plus size={18} />
          Add Attendance
        </button>

      </div>

      {/* =================================================
          SUMMARY CARDS
      ================================================= */}

      <div
        className="
          mb-6
          grid
          grid-cols-1
          gap-4
          sm:grid-cols-2
          lg:grid-cols-4
        "
      >

        {/* TOTAL */}

        <SummaryCard
          icon={<Users size={20} />}
          title="Total Records"
          value={attendanceList.length}
        />

        {/* PRESENT */}

        <SummaryCard
          icon={<CalendarDays size={20} />}
          title="Present"
          value={
            attendanceList.filter(
              (item) =>
                String(
                  item.status || ""
                ).toLowerCase() ===
                "present"
            ).length
          }
        />

        {/* ABSENT */}

        <SummaryCard
          icon={<Clock3 size={20} />}
          title="Absent"
          value={
            attendanceList.filter(
              (item) =>
                String(
                  item.status || ""
                ).toLowerCase() ===
                "absent"
            ).length
          }
        />

        {/* LATE */}

        <SummaryCard
          icon={<Clock3 size={20} />}
          title="Late"
          value={
            attendanceList.filter(
              (item) =>
                String(
                  item.status || ""
                ).toLowerCase() ===
                "late"
            ).length
          }
        />

      </div>

      {/* =================================================
          FILTER SECTION
      ================================================= */}

      <div
        className="
          mb-5
          rounded-2xl
          border
          border-gray-200
          bg-white
          p-4
          shadow-sm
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

          <div className="relative">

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
              onChange={handleSearch}
              placeholder="Search employee..."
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
            onChange={handleStatusFilter}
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

            <option value="All">
              All Status
            </option>

            <option value="Present">
              Present
            </option>

            <option value="Absent">
              Absent
            </option>

            <option value="Late">
              Late
            </option>

            <option value="Half Day">
              Half Day
            </option>

            <option value="Leave">
              Leave
            </option>

            <option value="Holiday">
              Holiday
            </option>

          </select>

          {/* DATE */}

          <input
            type="date"
            value={dateFilter}
            onChange={handleDateFilter}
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
          />

          {/* CLEAR */}

          <button
            type="button"
            onClick={clearFilters}
            disabled={!hasFilters}
            className="
              inline-flex
              h-11
              items-center
              justify-center
              gap-2
              rounded-xl
              border
              border-gray-200
              bg-white
              px-4
              text-sm
              font-semibold
              text-gray-600
              transition
              hover:bg-gray-50
              disabled:cursor-not-allowed
              disabled:opacity-40
            "
          >
            <X size={16} />
            Clear Filters
          </button>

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
          shadow-sm
          md:block
        "
      >

        <div className="overflow-x-auto">

          <table className="w-full min-w-[900px]">

            <thead>

              <tr
                className="
                  border-b
                  border-gray-100
                  bg-gray-50
                "
              >

                <th
                  className="
                    px-5
                    py-4
                    text-left
                    text-xs
                    font-bold
                    uppercase
                    tracking-wide
                    text-gray-500
                  "
                >
                  Employee
                </th>

                <th
                  className="
                    px-5
                    py-4
                    text-left
                    text-xs
                    font-bold
                    uppercase
                    tracking-wide
                    text-gray-500
                  "
                >
                  Date
                </th>

                <th
                  className="
                    px-5
                    py-4
                    text-left
                    text-xs
                    font-bold
                    uppercase
                    tracking-wide
                    text-gray-500
                  "
                >
                  Check In
                </th>

                <th
                  className="
                    px-5
                    py-4
                    text-left
                    text-xs
                    font-bold
                    uppercase
                    tracking-wide
                    text-gray-500
                  "
                >
                  Check Out
                </th>

                <th
                  className="
                    px-5
                    py-4
                    text-left
                    text-xs
                    font-bold
                    uppercase
                    tracking-wide
                    text-gray-500
                  "
                >
                  Status
                </th>

                <th
                  className="
                    px-5
                    py-4
                    text-right
                    text-xs
                    font-bold
                    uppercase
                    tracking-wide
                    text-gray-500
                  "
                >
                  Actions
                </th>

              </tr>

            </thead>

            <tbody>

              {currentAttendance.length > 0 ? (
                currentAttendance.map(
                  (item) => {

                    const employeeName =
                      item.employeeName ||
                      item.fullName ||
                      item.name ||
                      "Unknown Employee";

                    const employeeId =
                      item.employeeId ||
                      item.employeeCode ||
                      "—";

                    const date =
                      item.date ||
                      item.attendanceDate;

                    const checkIn =
                      item.checkIn || "—";

                    const checkOut =
                      item.checkOut || "—";

                    const status =
                      item.status ||
                      "Present";

                    return (
                      <tr
                        key={item.id}
                        className="
                          border-b
                          border-gray-100
                          transition
                          hover:bg-gray-50
                        "
                      >

                        {/* EMPLOYEE */}

                        <td className="px-5 py-4">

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
                                h-10
                                w-10
                                shrink-0
                                items-center
                                justify-center
                                rounded-full
                                bg-[#DCFCE7]
                                text-sm
                                font-bold
                                text-[#15803D]
                              "
                            >
                              {getInitials(
                                employeeName
                              )}
                            </div>

                            <div className="min-w-0">

                              <p
                                className="
                                  truncate
                                  text-sm
                                  font-semibold
                                  text-gray-800
                                "
                              >
                                {employeeName}
                              </p>

                              <p
                                className="
                                  mt-0.5
                                  text-xs
                                  text-gray-400
                                "
                              >
                                ID: {employeeId}
                              </p>

                            </div>

                          </div>

                        </td>

                        {/* DATE */}

                        <td className="px-5 py-4">

                          <p
                            className="
                              text-sm
                              font-medium
                              text-gray-700
                            "
                          >
                            {formatDate(date)}
                          </p>

                        </td>

                        {/* CHECK IN */}

                        <td className="px-5 py-4">

                          <span
                            className="
                              text-sm
                              text-gray-600
                            "
                          >
                            {checkIn}
                          </span>

                        </td>

                        {/* CHECK OUT */}

                        <td className="px-5 py-4">

                          <span
                            className="
                              text-sm
                              text-gray-600
                            "
                          >
                            {checkOut}
                          </span>

                        </td>

                        {/* STATUS */}

                        <td className="px-5 py-4">

                          <span
                            className={`
                              inline-flex
                              rounded-full
                              px-3
                              py-1.5
                              text-xs
                              font-bold
                              ${getStatusClass(
                                status
                              )}
                            `}
                          >
                            {status}
                          </span>

                        </td>

                        {/* ACTIONS */}

                        <td className="px-5 py-4">

                          <div
                            className="
                              flex
                              items-center
                              justify-end
                              gap-2
                            "
                          >

                            {/* DETAILS */}

                            <button
                              type="button"
                              onClick={() =>
                                navigate(
                                  `/attendance/${item.id}`
                                )
                              }
                              title="View Details"
                              className="
                                flex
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
                                hover:border-blue-200
                                hover:bg-blue-50
                                hover:text-blue-600
                              "
                            >
                              <Eye size={16} />
                            </button>

                            {/* EDIT */}

                            <button
                              type="button"
                              onClick={() =>
                                navigate(
                                  `/attendance/${item.id}/edit`
                                )
                              }
                              title="Edit Attendance"
                              className="
                                flex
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
                                hover:border-green-200
                                hover:bg-green-50
                                hover:text-[#16A34A]
                              "
                            >
                              <Edit size={16} />
                            </button>

                            {/* DELETE */}

                            <button
                              type="button"
                              onClick={() =>
                                setDeleteId(
                                  item.id
                                )
                              }
                              title="Delete Attendance"
                              className="
                                flex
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
                                hover:border-red-200
                                hover:bg-red-50
                                hover:text-red-600
                              "
                            >
                              <Trash2
                                size={16}
                              />
                            </button>

                          </div>

                        </td>

                      </tr>
                    );
                  }
                )
              ) : (
                <tr>

                  <td
                    colSpan={6}
                    className="px-5 py-16"
                  >

                    <EmptyState
                      hasFilters={hasFilters}
                      onClear={clearFilters}
                      onAdd={() =>
                        navigate(
                          "/attendance/add"
                        )
                      }
                    />

                  </td>

                </tr>
              )}

            </tbody>

          </table>

        </div>

      </div>

      {/* =================================================
          MOBILE CARDS
      ================================================= */}

      <div className="space-y-3 md:hidden">

        {currentAttendance.length > 0 ? (
          currentAttendance.map(
            (item) => {

              const employeeName =
                item.employeeName ||
                item.fullName ||
                item.name ||
                "Unknown Employee";

              const employeeId =
                item.employeeId ||
                item.employeeCode ||
                "—";

              const date =
                item.date ||
                item.attendanceDate;

              const status =
                item.status ||
                "Present";

              return (
                <div
                  key={item.id}
                  className="
                    rounded-2xl
                    border
                    border-gray-200
                    bg-white
                    p-4
                    shadow-sm
                  "
                >

                  {/* TOP */}

                  <div
                    className="
                      flex
                      items-start
                      justify-between
                      gap-3
                    "
                  >

                    <div
                      className="
                        flex
                        min-w-0
                        items-center
                        gap-3
                      "
                    >

                      <div
                        className="
                          flex
                          h-11
                          w-11
                          shrink-0
                          items-center
                          justify-center
                          rounded-full
                          bg-[#DCFCE7]
                          text-sm
                          font-bold
                          text-[#15803D]
                        "
                      >
                        {getInitials(
                          employeeName
                        )}
                      </div>

                      <div className="min-w-0">

                        <p
                          className="
                            truncate
                            text-sm
                            font-bold
                            text-gray-800
                          "
                        >
                          {employeeName}
                        </p>

                        <p
                          className="
                            mt-0.5
                            text-xs
                            text-gray-400
                          "
                        >
                          ID: {employeeId}
                        </p>

                      </div>

                    </div>

                    <span
                      className={`
                        shrink-0
                        rounded-full
                        px-2.5
                        py-1
                        text-[11px]
                        font-bold
                        ${getStatusClass(
                          status
                        )}
                      `}
                    >
                      {status}
                    </span>

                  </div>

                  {/* DETAILS */}

                  <div
                    className="
                      mt-4
                      grid
                      grid-cols-2
                      gap-3
                    "
                  >

                    <MobileInfo
                      label="Date"
                      value={formatDate(date)}
                    />

                    <MobileInfo
                      label="Check In"
                      value={
                        item.checkIn || "—"
                      }
                    />

                    <MobileInfo
                      label="Check Out"
                      value={
                        item.checkOut || "—"
                      }
                    />

                    <MobileInfo
                      label="Status"
                      value={status}
                    />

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

                    {/* DETAILS */}

                    <button
                      type="button"
                      onClick={() =>
                        navigate(
                          `/attendance/${item.id}`
                        )
                      }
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
                        hover:bg-gray-50
                      "
                    >
                      <Eye size={15} />
                      Details
                    </button>

                    {/* EDIT */}

                    <button
                      type="button"
                      onClick={() =>
                        navigate(
                          `/attendance/${item.id}/edit`
                        )
                      }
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
                      <Edit size={15} />
                      Edit
                    </button>

                    {/* DELETE */}

                    <button
                      type="button"
                      onClick={() =>
                        setDeleteId(item.id)
                      }
                      className="
                        inline-flex
                        h-10
                        items-center
                        justify-center
                        gap-1.5
                        rounded-xl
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
                      <Trash2 size={15} />
                      Delete
                    </button>

                  </div>

                </div>
              );
            }
          )
        ) : (
          <div
            className="
              rounded-2xl
              border
              border-gray-200
              bg-white
              px-5
              py-12
            "
          >
            <EmptyState
              hasFilters={hasFilters}
              onClear={clearFilters}
              onAdd={() =>
                navigate(
                  "/attendance/add"
                )
              }
            />
          </div>
        )}

      </div>

      {/* =================================================
          PAGINATION
      ================================================= */}

      {filteredAttendance.length > 0 && (
        <div
          className="
            mt-5
            flex
            flex-col
            gap-3
            rounded-2xl
            border
            border-gray-200
            bg-white
            px-4
            py-3
            sm:flex-row
            sm:items-center
            sm:justify-between
          "
        >

          <p
            className="
              text-xs
              text-gray-500
            "
          >
            Showing{" "}
            <span className="font-semibold text-gray-700">
              {startIndex + 1}
            </span>{" "}
            to{" "}
            <span className="font-semibold text-gray-700">
              {Math.min(
                startIndex + itemsPerPage,
                filteredAttendance.length
              )}
            </span>{" "}
            of{" "}
            <span className="font-semibold text-gray-700">
              {filteredAttendance.length}
            </span>{" "}
            records
          </p>

          <div
            className="
              flex
              items-center
              gap-2
            "
          >

            <button
              type="button"
              onClick={() =>
                goToPage(
                  safePage - 1
                )
              }
              disabled={safePage === 1}
              className="
                flex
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
                hover:bg-gray-50
                disabled:cursor-not-allowed
                disabled:opacity-40
              "
            >
              <ChevronLeft size={16} />
            </button>

            <span
              className="
                min-w-[70px]
                text-center
                text-xs
                font-semibold
                text-gray-600
              "
            >
              Page {safePage} /{" "}
              {totalPages}
            </span>

            <button
              type="button"
              onClick={() =>
                goToPage(
                  safePage + 1
                )
              }
              disabled={
                safePage === totalPages
              }
              className="
                flex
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
                hover:bg-gray-50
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
              p-6
              shadow-xl
            "
          >

            <div
              className="
                flex
                h-12
                w-12
                items-center
                justify-center
                rounded-full
                bg-red-50
                text-red-600
              "
            >
              <Trash2 size={20} />
            </div>

            <h2
              className="
                mt-4
                text-lg
                font-bold
                text-gray-900
              "
            >
              Delete Attendance?
            </h2>

            <p
              className="
                mt-2
                text-sm
                leading-6
                text-gray-500
              "
            >
              Are you sure you want to delete
              this attendance record? This
              action cannot be undone.
            </p>

            <div
              className="
                mt-6
                flex
                flex-col-reverse
                gap-2
                sm:flex-row
                sm:justify-end
              "
            >

              <button
                type="button"
                onClick={() =>
                  setDeleteId(null)
                }
                className="
                  h-10
                  rounded-xl
                  border
                  border-gray-200
                  px-5
                  text-sm
                  font-semibold
                  text-gray-600
                  hover:bg-gray-50
                "
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleDelete}
                className="
                  h-10
                  rounded-xl
                  bg-red-600
                  px-5
                  text-sm
                  font-semibold
                  text-white
                  hover:bg-red-700
                "
              >
                Delete
              </button>

            </div>

          </div>

        </div>
      )}

    </div>
  );
}

/* =========================================================
   SUMMARY CARD
========================================================= */

function SummaryCard({
  icon,
  title,
  value,
}) {
  return (
    <div
      className="
        rounded-2xl
        border
        border-gray-200
        bg-white
        p-5
        shadow-sm
      "
    >

      <div className="flex items-center gap-3">

        <div
          className="
            flex
            h-10
            w-10
            items-center
            justify-center
            rounded-xl
            bg-[#F0FDF4]
            text-[#16A34A]
          "
        >
          {icon}
        </div>

        <div>

          <p
            className="
              text-xs
              font-medium
              text-gray-400
            "
          >
            {title}
          </p>

          <p
            className="
              mt-1
              text-xl
              font-bold
              text-gray-900
            "
          >
            {value}
          </p>

        </div>

      </div>

    </div>
  );
}

/* =========================================================
   MOBILE INFO
========================================================= */

function MobileInfo({
  label,
  value,
}) {
  return (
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
          font-bold
          uppercase
          tracking-wide
          text-gray-400
        "
      >
        {label}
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
        {value}
      </p>

    </div>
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
        flex-col
        items-center
        justify-center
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
        <CalendarDays size={24} />
      </div>

      <h3
        className="
          mt-4
          text-base
          font-bold
          text-gray-800
        "
      >
        No attendance records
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
          ? "No attendance records match your current filters."
          : "No attendance records have been added yet."}
      </p>

      <div
        className="
          mt-5
          flex
          flex-col
          gap-2
          sm:flex-row
        "
      >

        {hasFilters && (
          <button
            type="button"
            onClick={onClear}
            className="
              h-10
              rounded-xl
              border
              border-gray-200
              bg-white
              px-4
              text-sm
              font-semibold
              text-gray-600
              hover:bg-gray-50
            "
          >
            Clear Filters
          </button>
        )}

        <button
          type="button"
          onClick={onAdd}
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
            hover:bg-[#15803D]
          "
        >
          <Plus size={16} />
          Add Attendance
        </button>

      </div>

    </div>
  );
}

/* =========================================================
   INITIALS
========================================================= */

function getInitials(name) {
  if (!name) return "EM";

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