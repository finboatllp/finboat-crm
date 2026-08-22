import { useMemo, useState } from "react";
import {
  CalendarDays,
  Download,
  FileText,
  Users,
  CheckCircle2,
  XCircle,
  Clock3,
  BriefcaseBusiness,
} from "lucide-react";
import { useAttendance } from "../../context/AttendanceContext";

export default function AttendanceReports() {
  const { attendance = [] } = useAttendance();

  const [month, setMonth] = useState(
    new Date().toISOString().slice(0, 7)
  );

  const [statusFilter, setStatusFilter] =
    useState("All");

  const attendanceList = Array.isArray(attendance)
    ? attendance
    : [];

  /* =====================================================
     MONTH FILTER
  ===================================================== */

  const monthlyAttendance = useMemo(() => {
    return attendanceList.filter((item) => {
      const date =
        item.date ||
        item.attendanceDate ||
        "";

      if (!date) return false;

      return String(date).startsWith(month);
    });
  }, [attendanceList, month]);

  /* =====================================================
     STATUS FILTER
  ===================================================== */

  const filteredAttendance = useMemo(() => {
    if (statusFilter === "All") {
      return monthlyAttendance;
    }

    return monthlyAttendance.filter(
      (item) =>
        String(item.status || "").toLowerCase() ===
        statusFilter.toLowerCase()
    );
  }, [
    monthlyAttendance,
    statusFilter,
  ]);

  /* =====================================================
     SUMMARY
  ===================================================== */

  const total = monthlyAttendance.length;

  const present = monthlyAttendance.filter(
    (item) =>
      String(item.status || "").toLowerCase() ===
      "present"
  ).length;

  const absent = monthlyAttendance.filter(
    (item) =>
      String(item.status || "").toLowerCase() ===
      "absent"
  ).length;

  const late = monthlyAttendance.filter(
    (item) =>
      String(item.status || "").toLowerCase() ===
      "late"
  ).length;

  const leave = monthlyAttendance.filter(
    (item) =>
      String(item.status || "").toLowerCase() ===
      "leave"
  ).length;

  const halfDay = monthlyAttendance.filter(
    (item) =>
      String(item.status || "").toLowerCase() ===
      "half day"
  ).length;

  const presentPercentage =
    total > 0
      ? Math.round((present / total) * 100)
      : 0;

  /* =====================================================
     EMPLOYEE SUMMARY
  ===================================================== */

  const employeeSummary = useMemo(() => {
    const grouped = {};

    monthlyAttendance.forEach((item) => {
      const employeeId =
        item.employeeId ||
        item.employeeCode ||
        item.employeeName ||
        item.name ||
        "unknown";

      const employeeName =
        item.employeeName ||
        item.fullName ||
        item.name ||
        "Unknown Employee";

      if (!grouped[employeeId]) {
        grouped[employeeId] = {
          employeeId,
          employeeName,
          present: 0,
          absent: 0,
          late: 0,
          leave: 0,
          halfDay: 0,
          total: 0,
        };
      }

      const status = String(
        item.status || ""
      ).toLowerCase();

      grouped[employeeId].total += 1;

      if (status === "present") {
        grouped[employeeId].present += 1;
      }

      if (status === "absent") {
        grouped[employeeId].absent += 1;
      }

      if (status === "late") {
        grouped[employeeId].late += 1;
      }

      if (status === "leave") {
        grouped[employeeId].leave += 1;
      }

      if (status === "half day") {
        grouped[employeeId].halfDay += 1;
      }
    });

    return Object.values(grouped);
  }, [monthlyAttendance]);

  /* =====================================================
     DOWNLOAD CSV
  ===================================================== */

  const handleDownloadCSV = () => {
    if (!filteredAttendance.length) {
      return;
    }

    const headers = [
      "Employee ID",
      "Employee Name",
      "Date",
      "Check In",
      "Check Out",
      "Status",
      "Remarks",
    ];

    const rows = filteredAttendance.map(
      (item) => [
        item.employeeId ||
          item.employeeCode ||
          "",
        item.employeeName ||
          item.fullName ||
          item.name ||
          "",
        item.date ||
          item.attendanceDate ||
          "",
        item.checkIn || "",
        item.checkOut || "",
        item.status || "",
        item.remarks ||
          item.note ||
          "",
      ]
    );

    const csv = [
      headers,
      ...rows,
    ]
      .map((row) =>
        row
          .map((value) =>
            `"${String(value).replace(
              /"/g,
              '""'
            )}"`
          )
          .join(",")
      )
      .join("\n");

    const blob = new Blob(
      [csv],
      {
        type: "text/csv;charset=utf-8;",
      }
    );

    const url =
      URL.createObjectURL(blob);

    const link =
      document.createElement("a");

    link.href = url;
    link.download = `attendance-report-${month}.csv`;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  };

  /* =====================================================
     FORMAT DATE
  ===================================================== */

  const formatDate = (value) => {
    if (!value) return "—";

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
      return value;
    }

    return date.toLocaleDateString(
      "en-IN",
      {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }
    );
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

      case "leave":
        return "bg-blue-50 text-blue-700";

      case "half day":
        return "bg-orange-50 text-orange-700";

      default:
        return "bg-gray-100 text-gray-600";
    }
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

        <div>

          <h1
            className="
              text-xl
              font-bold
              text-gray-900
              sm:text-2xl
            "
          >
            Attendance Reports
          </h1>

          <p
            className="
              mt-1
              text-xs
              text-gray-500
              sm:text-sm
            "
          >
            View monthly attendance
            performance and employee reports.
          </p>

        </div>

        <button
          type="button"
          onClick={handleDownloadCSV}
          disabled={!filteredAttendance.length}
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
            transition
            hover:bg-[#15803D]
            disabled:cursor-not-allowed
            disabled:opacity-40
            sm:w-auto
          "
        >
          <Download size={17} />
          Export Report
        </button>

      </div>

      {/* =================================================
          FILTERS
      ================================================= */}

      <div
        className="
          mb-6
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
            gap-4
            sm:grid-cols-2
          "
        >

          {/* MONTH */}

          <div>

            <label
              className="
                mb-2
                block
                text-xs
                font-semibold
                text-gray-600
              "
            >
              Report Month
            </label>

            <div className="relative">

              <CalendarDays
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
                type="month"
                value={month}
                onChange={(e) =>
                  setMonth(e.target.value)
                }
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
                  focus:border-[#16A34A]
                  focus:ring-2
                  focus:ring-[#16A34A]/10
                "
              />

            </div>

          </div>

          {/* STATUS */}

          <div>

            <label
              className="
                mb-2
                block
                text-xs
                font-semibold
                text-gray-600
              "
            >
              Status
            </label>

            <select
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(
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
            </select>

          </div>

        </div>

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
          lg:grid-cols-3
          xl:grid-cols-6
        "
      >

        <ReportCard
          icon={<Users size={20} />}
          title="Total"
          value={total}
        />

        <ReportCard
          icon={<CheckCircle2 size={20} />}
          title="Present"
          value={present}
        />

        <ReportCard
          icon={<XCircle size={20} />}
          title="Absent"
          value={absent}
        />

        <ReportCard
          icon={<Clock3 size={20} />}
          title="Late"
          value={late}
        />

        <ReportCard
          icon={<BriefcaseBusiness size={20} />}
          title="Leave"
          value={leave}
        />

        <ReportCard
          icon={<FileText size={20} />}
          title="Half Day"
          value={halfDay}
        />

      </div>

      {/* =================================================
          ATTENDANCE PERCENTAGE
      ================================================= */}

      <div
        className="
          mb-6
          rounded-2xl
          border
          border-gray-200
          bg-white
          p-5
          shadow-sm
          sm:p-6
        "
      >

        <div
          className="
            flex
            flex-col
            gap-3
            sm:flex-row
            sm:items-center
            sm:justify-between
          "
        >

          <div>

            <h2
              className="
                text-base
                font-bold
                text-gray-800
              "
            >
              Overall Attendance
            </h2>

            <p
              className="
                mt-1
                text-xs
                text-gray-400
              "
            >
              Attendance percentage for
              selected month.
            </p>

          </div>

          <p
            className="
              text-2xl
              font-bold
              text-[#16A34A]
            "
          >
            {presentPercentage}%
          </p>

        </div>

        <div
          className="
            mt-5
            h-3
            overflow-hidden
            rounded-full
            bg-gray-100
          "
        >
          <div
            className="
              h-full
              rounded-full
              bg-[#16A34A]
              transition-all
            "
            style={{
              width: `${presentPercentage}%`,
            }}
          />
        </div>

      </div>

      {/* =================================================
          EMPLOYEE REPORT
      ================================================= */}

      <div
        className="
          mb-6
          overflow-hidden
          rounded-2xl
          border
          border-gray-200
          bg-white
          shadow-sm
        "
      >

        <div
          className="
            border-b
            border-gray-100
            px-5
            py-5
          "
        >

          <h2
            className="
              text-base
              font-bold
              text-gray-800
            "
          >
            Employee Attendance Summary
          </h2>

          <p
            className="
              mt-1
              text-xs
              text-gray-400
            "
          >
            Employee-wise attendance
            performance.
          </p>

        </div>

        <div className="overflow-x-auto">

          <table
            className="
              w-full
              min-w-[850px]
            "
          >

            <thead>

              <tr
                className="
                  border-b
                  border-gray-100
                  bg-gray-50
                "
              >

                <th className="report-th">
                  Employee
                </th>

                <th className="report-th">
                  Present
                </th>

                <th className="report-th">
                  Absent
                </th>

                <th className="report-th">
                  Late
                </th>

                <th className="report-th">
                  Leave
                </th>

                <th className="report-th">
                  Half Day
                </th>

                <th className="report-th">
                  Total
                </th>

              </tr>

            </thead>

            <tbody>

              {employeeSummary.length > 0 ? (
                employeeSummary.map(
                  (employee) => (
                    <tr
                      key={employee.employeeId}
                      className="
                        border-b
                        border-gray-100
                        hover:bg-gray-50
                      "
                    >

                      <td className="report-td">

                        <div>

                          <p
                            className="
                              text-sm
                              font-semibold
                              text-gray-800
                            "
                          >
                            {
                              employee.employeeName
                            }
                          </p>

                          <p
                            className="
                              mt-0.5
                              text-xs
                              text-gray-400
                            "
                          >
                            ID:{" "}
                            {
                              employee.employeeId
                            }
                          </p>

                        </div>

                      </td>

                      <td className="report-td">
                        <span className="font-semibold text-green-600">
                          {employee.present}
                        </span>
                      </td>

                      <td className="report-td">
                        <span className="font-semibold text-red-600">
                          {employee.absent}
                        </span>
                      </td>

                      <td className="report-td">
                        <span className="font-semibold text-yellow-600">
                          {employee.late}
                        </span>
                      </td>

                      <td className="report-td">
                        <span className="font-semibold text-blue-600">
                          {employee.leave}
                        </span>
                      </td>

                      <td className="report-td">
                        <span className="font-semibold text-orange-600">
                          {employee.halfDay}
                        </span>
                      </td>

                      <td className="report-td">
                        <span className="font-bold text-gray-800">
                          {employee.total}
                        </span>
                      </td>

                    </tr>
                  )
                )
              ) : (
                <tr>

                  <td
                    colSpan={7}
                    className="
                      px-5
                      py-12
                      text-center
                      text-sm
                      text-gray-400
                    "
                  >
                    No employee attendance
                    data available for this
                    month.
                  </td>

                </tr>
              )}

            </tbody>

          </table>

        </div>

      </div>

      {/* =================================================
          ATTENDANCE RECORDS
      ================================================= */}

      <div
        className="
          overflow-hidden
          rounded-2xl
          border
          border-gray-200
          bg-white
          shadow-sm
        "
      >

        <div
          className="
            border-b
            border-gray-100
            px-5
            py-5
          "
        >

          <h2
            className="
              text-base
              font-bold
              text-gray-800
            "
          >
            Attendance Records
          </h2>

          <p
            className="
              mt-1
              text-xs
              text-gray-400
            "
          >
            Detailed records for selected
            month.
          </p>

        </div>

        <div className="overflow-x-auto">

          <table
            className="
              w-full
              min-w-[850px]
            "
          >

            <thead>

              <tr
                className="
                  border-b
                  border-gray-100
                  bg-gray-50
                "
              >

                <th className="report-th">
                  Employee
                </th>

                <th className="report-th">
                  Date
                </th>

                <th className="report-th">
                  Check In
                </th>

                <th className="report-th">
                  Check Out
                </th>

                <th className="report-th">
                  Status
                </th>

                <th className="report-th">
                  Remarks
                </th>

              </tr>

            </thead>

            <tbody>

              {filteredAttendance.length > 0 ? (
                filteredAttendance.map(
                  (item) => {

                    const name =
                      item.employeeName ||
                      item.fullName ||
                      item.name ||
                      "Unknown Employee";

                    return (
                      <tr
                        key={item.id}
                        className="
                          border-b
                          border-gray-100
                          hover:bg-gray-50
                        "
                      >

                        <td className="report-td">

                          <p
                            className="
                              text-sm
                              font-semibold
                              text-gray-800
                            "
                          >
                            {name}
                          </p>

                          <p
                            className="
                              mt-0.5
                              text-xs
                              text-gray-400
                            "
                          >
                            ID:{" "}
                            {item.employeeId ||
                              item.employeeCode ||
                              "—"}
                          </p>

                        </td>

                        <td className="report-td">
                          {formatDate(
                            item.date ||
                              item.attendanceDate
                          )}
                        </td>

                        <td className="report-td">
                          {item.checkIn || "—"}
                        </td>

                        <td className="report-td">
                          {item.checkOut || "—"}
                        </td>

                        <td className="report-td">

                          <span
                            className={`
                              inline-flex
                              rounded-full
                              px-3
                              py-1.5
                              text-xs
                              font-bold
                              ${getStatusClass(
                                item.status
                              )}
                            `}
                          >
                            {item.status ||
                              "—"}
                          </span>

                        </td>

                        <td className="report-td">

                          <span
                            className="
                              block
                              max-w-[220px]
                              truncate
                              text-xs
                              text-gray-500
                            "
                          >
                            {item.remarks ||
                              item.note ||
                              "—"}
                          </span>

                        </td>

                      </tr>
                    );
                  }
                )
              ) : (
                <tr>

                  <td
                    colSpan={6}
                    className="
                      px-5
                      py-12
                      text-center
                      text-sm
                      text-gray-400
                    "
                  >
                    No attendance records
                    found.
                  </td>

                </tr>
              )}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}

/* =========================================================
   REPORT CARD
========================================================= */

function ReportCard({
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