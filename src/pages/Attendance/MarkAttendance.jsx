import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, CalendarDays, CheckCircle2, Save } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAttendance } from "../../context/AttendanceContext";

export default function MarkAttendance() {
  const navigate = useNavigate();

  const {
    employees = [],
    markAttendance,
    getAttendanceByDate,
  } = useAttendance();

  const today = new Date().toISOString().split("T")[0];

  const [date, setDate] = useState(today);
  const [attendance, setAttendance] = useState({});
  const [loading, setLoading] = useState(false);

  const timeDisabled = (status) =>
    ["Absent", "Leave", "Holiday"].includes(status);

  /* =====================================================
     LOAD ATTENDANCE FOR SELECTED DATE
  ===================================================== */

  useEffect(() => {
    const existingRecords =
      typeof getAttendanceByDate === "function"
        ? getAttendanceByDate(date)
        : [];

    const attendanceMap = {};

    if (Array.isArray(existingRecords)) {
      existingRecords.forEach((record) => {
        const employeeId =
          record.employeeId || record.employee?.id;

        if (employeeId) {
          attendanceMap[employeeId] = {
            status: record.status || "Present",
            checkIn: record.checkIn || "",
            checkOut: record.checkOut || "",
            remarks: record.remarks || "",
          };
        }
      });
    }

    employees.forEach((employee) => {
      const id = employee.id;

      if (!attendanceMap[id]) {
        attendanceMap[id] = {
          status: "Present",
          checkIn: "",
          checkOut: "",
          remarks: "",
        };
      }
    });

    setAttendance(attendanceMap);
  }, [date, employees, getAttendanceByDate]);

  /* =====================================================
     SUMMARY
  ===================================================== */

  const summary = useMemo(() => {
    const values = Object.values(attendance);

    return {
      total: employees.length,
      present: values.filter(
        (item) => item.status === "Present"
      ).length,
      absent: values.filter(
        (item) => item.status === "Absent"
      ).length,
      leave: values.filter(
        (item) => item.status === "Leave"
      ).length,
      halfDay: values.filter(
        (item) => item.status === "Half Day"
      ).length,
    };
  }, [attendance, employees]);

  /* =====================================================
     UPDATE EMPLOYEE ATTENDANCE
  ===================================================== */

  const updateAttendance = (
    employeeId,
    field,
    value
  ) => {
    setAttendance((previous) => ({
      ...previous,
      [employeeId]: {
        ...(previous[employeeId] || {}),
        [field]: value,
        ...(field === "status" && timeDisabled(value)
          ? { checkIn: "", checkOut: "" }
          : {}),
      },
    }));
  };

  /* =====================================================
     MARK ALL PRESENT
  ===================================================== */

  const markAllPresent = () => {
    setAttendance((previous) => {
      const updated = { ...previous };

      employees.forEach((employee) => {
        updated[employee.id] = {
          ...(updated[employee.id] || {}),
          status: "Present",
        };
      });

      return updated;
    });
  };

  /* =====================================================
     SAVE ATTENDANCE
  ===================================================== */

  const handleSave = async () => {
    if (employees.length === 0) {
      return;
    }

    setLoading(true);

    try {
      for (const employee of employees) {
        const record = attendance[employee.id] || {};

        const attendanceData = {
          id: `ATT-${Date.now()}-${employee.id}`,
          employeeId: employee.id,
          employeeName:
            employee.fullName ||
            employee.name ||
            "Employee",
          date,
          status: record.status || "Present",
          checkIn: record.checkIn || "",
          checkOut: record.checkOut || "",
          remarks: record.remarks || "",
        };

        await Promise.resolve(
          markAttendance(attendanceData)
        );
      }

      navigate("/attendance");
    } catch (error) {
      console.error(
        "Unable to save attendance:",
        error
      );
    } finally {
      setLoading(false);
    }
  };

  /* =====================================================
     EMPTY EMPLOYEES
  ===================================================== */

  if (employees.length === 0) {
    return (
      <div className="w-full min-w-0">
        <div className="rounded-2xl border border-gray-200 bg-white p-8 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gray-100 text-gray-400">
            <CalendarDays size={24} />
          </div>

          <h2 className="mt-4 text-lg font-bold text-gray-800">
            No Employees Found
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            Add employees first before marking attendance.
          </p>

          <button
            type="button"
            onClick={() => navigate("/employees/add")}
            className="mt-5 inline-flex h-10 items-center justify-center rounded-xl bg-[#16A34A] px-5 text-sm font-semibold text-white transition hover:bg-[#15803D]"
          >
            Add Employee
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full min-w-0">
      {/* =================================================
          HEADER
      ================================================= */}

      <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <button
            type="button"
            onClick={() => navigate("/attendance")}
            className="mb-3 inline-flex items-center gap-1.5 text-xs font-semibold text-gray-500 transition hover:text-[#16A34A]"
          >
            <ArrowLeft size={15} />
            Back to Attendance
          </button>

          <h1 className="text-xl font-bold text-gray-900 sm:text-2xl">
            Mark Attendance
          </h1>

          <p className="mt-1 text-xs text-gray-500 sm:text-sm">
            Mark employee attendance for the selected date.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={markAllPresent}
            className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-4 text-sm font-semibold text-gray-700 shadow-sm transition hover:border-[#16A34A] hover:bg-[#F0FDF4] hover:text-[#15803D]"
          >
            <CheckCircle2 size={17} />
            Mark All Present
          </button>

          <button
            type="button"
            onClick={handleSave}
            disabled={loading}
            className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-[#16A34A] px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-[#15803D] disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Save size={17} />
            {loading ? "Saving..." : "Save Attendance"}
          </button>
        </div>
      </div>

      {/* =================================================
          DATE + SUMMARY
      ================================================= */}

      <div className="mb-5 grid grid-cols-1 gap-4 lg:grid-cols-[260px_1fr]">
        {/* DATE */}

        <div className="rounded-2xl border border-gray-200 bg-white p-4">
          <label className="mb-2 block text-xs font-bold uppercase tracking-wide text-gray-500">
            Attendance Date
          </label>

          <div className="relative">
            <CalendarDays
              size={17}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="h-11 w-full rounded-xl border border-gray-200 bg-white pl-10 pr-3 text-sm text-gray-700 outline-none transition focus:border-[#16A34A] focus:ring-2 focus:ring-[#16A34A]/10"
            />
          </div>
        </div>

        {/* SUMMARY */}

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <SummaryCard
            label="Total"
            value={summary.total}
          />

          <SummaryCard
            label="Present"
            value={summary.present}
            valueClass="text-green-600"
          />

          <SummaryCard
            label="Absent"
            value={summary.absent}
            valueClass="text-red-500"
          />

          <SummaryCard
            label="Leave"
            value={summary.leave}
            valueClass="text-yellow-600"
          />
        </div>
      </div>

      {/* =================================================
          ATTENDANCE TABLE
      ================================================= */}

      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
        {/* DESKTOP */}

        <div className="hidden overflow-x-auto md:block">
          <table className="w-full min-w-[900px]">
            <thead>
              <tr className="border-b border-gray-100 bg-gray-50">
                <th className="px-5 py-3 text-left text-[11px] font-bold uppercase tracking-wide text-gray-400">
                  Employee
                </th>

                <th className="px-5 py-3 text-left text-[11px] font-bold uppercase tracking-wide text-gray-400">
                  Status
                </th>

                <th className="px-5 py-3 text-left text-[11px] font-bold uppercase tracking-wide text-gray-400">
                  Check In
                </th>

                <th className="px-5 py-3 text-left text-[11px] font-bold uppercase tracking-wide text-gray-400">
                  Check Out
                </th>

                <th className="px-5 py-3 text-left text-[11px] font-bold uppercase tracking-wide text-gray-400">
                  Remarks
                </th>
              </tr>
            </thead>

            <tbody>
              {employees.map((employee) => {
                const id = employee.id;

                const record = attendance[id] || {
                  status: "Present",
                  checkIn: "",
                  checkOut: "",
                  remarks: "",
                };

                return (
                  <tr
                    key={id}
                    className="border-b border-gray-100 last:border-0 hover:bg-gray-50"
                  >
                    {/* EMPLOYEE */}

                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <EmployeeAvatar
                          name={
                            employee.fullName ||
                            employee.name
                          }
                        />

                        <div className="min-w-0">
                          <p className="truncate text-sm font-bold text-gray-800">
                            {employee.fullName ||
                              employee.name ||
                              "Employee"}
                          </p>

                          <p className="mt-0.5 text-xs text-gray-400">
                            {employee.employeeId ||
                              employee.id}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* STATUS */}

                    <td className="px-5 py-4">
                      <select
                        value={record.status}
                        onChange={(e) =>
                          updateAttendance(
                            id,
                            "status",
                            e.target.value
                          )
                        }
                        className={`h-10 rounded-xl border px-3 text-xs font-semibold outline-none ${
                          record.status === "Present"
                            ? "border-green-200 bg-green-50 text-green-700"
                            : record.status === "Absent"
                            ? "border-red-200 bg-red-50 text-red-600"
                            : record.status === "Leave"
                            ? "border-yellow-200 bg-yellow-50 text-yellow-700"
                            : "border-blue-200 bg-blue-50 text-blue-700"
                        }`}
                      >
                        <option value="Present">
                          Present
                        </option>

                        <option value="Absent">
                          Absent
                        </option>

                        <option value="Leave">
                          Leave
                        </option>

                        <option value="Late">
                          Late
                        </option>

                        <option value="Half Day">
                          Half Day
                        </option>

                        <option value="Holiday">
                          Holiday
                        </option>
                      </select>
                    </td>

                    {/* CHECK IN */}

                    <td className="px-5 py-4">
                      <input
                        type="time"
                        value={record.checkIn}
                        onChange={(e) =>
                          updateAttendance(
                            id,
                            "checkIn",
                            e.target.value
                          )
                        }
                        disabled={timeDisabled(record.status)}
                        className="h-10 rounded-xl border border-gray-200 px-3 text-xs text-gray-700 outline-none focus:border-[#16A34A]"
                      />
                    </td>

                    {/* CHECK OUT */}

                    <td className="px-5 py-4">
                      <input
                        type="time"
                        value={record.checkOut}
                        onChange={(e) =>
                          updateAttendance(
                            id,
                            "checkOut",
                            e.target.value
                          )
                        }
                        disabled={timeDisabled(record.status)}
                        className="h-10 rounded-xl border border-gray-200 px-3 text-xs text-gray-700 outline-none focus:border-[#16A34A]"
                      />
                    </td>

                    {/* REMARKS */}

                    <td className="px-5 py-4">
                      <input
                        type="text"
                        value={record.remarks}
                        onChange={(e) =>
                          updateAttendance(
                            id,
                            "remarks",
                            e.target.value
                          )
                        }
                        placeholder="Optional"
                        className="h-10 w-full max-w-[180px] rounded-xl border border-gray-200 px-3 text-xs text-gray-700 outline-none placeholder:text-gray-400 focus:border-[#16A34A]"
                      />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* =================================================
            MOBILE
        ================================================= */}

        <div className="space-y-3 p-3 md:hidden">
          {employees.map((employee) => {
            const id = employee.id;

            const record = attendance[id] || {
              status: "Present",
              checkIn: "",
              checkOut: "",
              remarks: "",
            };

            return (
              <div
                key={id}
                className="rounded-2xl border border-gray-200 p-4"
              >
                {/* EMPLOYEE */}

                <div className="flex items-center gap-3">
                  <EmployeeAvatar
                    name={
                      employee.fullName ||
                      employee.name
                    }
                  />

                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-gray-800">
                      {employee.fullName ||
                        employee.name ||
                        "Employee"}
                    </p>

                    <p className="mt-0.5 text-xs text-gray-400">
                      {employee.employeeId ||
                        employee.id}
                    </p>
                  </div>
                </div>

                {/* STATUS */}

                <div className="mt-4">
                  <label className="mb-1.5 block text-xs font-semibold text-gray-500">
                    Status
                  </label>

                  <select
                    value={record.status}
                    onChange={(e) =>
                      updateAttendance(
                        id,
                        "status",
                        e.target.value
                      )
                    }
                    className="h-10 w-full rounded-xl border border-gray-200 bg-white px-3 text-sm text-gray-700 outline-none focus:border-[#16A34A]"
                  >
                    <option value="Present">
                      Present
                    </option>

                    <option value="Absent">
                      Absent
                    </option>

                    <option value="Leave">
                      Leave
                    </option>

                    <option value="Late">
                      Late
                    </option>

                    <option value="Half Day">
                      Half Day
                    </option>

                    <option value="Holiday">
                      Holiday
                    </option>
                  </select>
                </div>

                {/* TIMES */}

                <div className="mt-3 grid grid-cols-2 gap-3">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-gray-500">
                      Check In
                    </label>

                    <input
                      type="time"
                      value={record.checkIn}
                      onChange={(e) =>
                        updateAttendance(
                          id,
                          "checkIn",
                          e.target.value
                        )
                      }
                      disabled={timeDisabled(record.status)}
                      className="h-10 w-full rounded-xl border border-gray-200 px-3 text-sm text-gray-700 outline-none focus:border-[#16A34A]"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-gray-500">
                      Check Out
                    </label>

                    <input
                      type="time"
                      value={record.checkOut}
                      onChange={(e) =>
                        updateAttendance(
                          id,
                          "checkOut",
                          e.target.value
                        )
                      }
                      disabled={timeDisabled(record.status)}
                      className="h-10 w-full rounded-xl border border-gray-200 px-3 text-sm text-gray-700 outline-none focus:border-[#16A34A]"
                    />
                  </div>
                </div>

                {/* REMARKS */}

                <div className="mt-3">
                  <label className="mb-1.5 block text-xs font-semibold text-gray-500">
                    Remarks
                  </label>

                  <input
                    type="text"
                    value={record.remarks}
                    onChange={(e) =>
                      updateAttendance(
                        id,
                        "remarks",
                        e.target.value
                      )
                    }
                    placeholder="Optional"
                    className="h-10 w-full rounded-xl border border-gray-200 px-3 text-sm text-gray-700 outline-none placeholder:text-gray-400 focus:border-[#16A34A]"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* =================================================
          BOTTOM ACTIONS
      ================================================= */}

      <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
        <button
          type="button"
          onClick={() => navigate("/attendance")}
          className="h-10 rounded-xl border border-gray-200 bg-white px-5 text-sm font-semibold text-gray-600 transition hover:bg-gray-50"
        >
          Cancel
        </button>

        <button
          type="button"
          onClick={handleSave}
          disabled={loading}
          className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-[#16A34A] px-5 text-sm font-semibold text-white transition hover:bg-[#15803D] disabled:cursor-not-allowed disabled:opacity-60"
        >
          <Save size={16} />
          {loading ? "Saving..." : "Save Attendance"}
        </button>
      </div>
    </div>
  );
}

/* =========================================================
   SUMMARY CARD
========================================================= */

function SummaryCard({
  label,
  value,
  valueClass = "text-gray-800",
}) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-4">
      <p className="text-[10px] font-bold uppercase tracking-wide text-gray-400">
        {label}
      </p>

      <p
        className={`mt-1 text-xl font-bold ${valueClass}`}
      >
        {value}
      </p>
    </div>
  );
}

/* =========================================================
   EMPLOYEE AVATAR
========================================================= */

function EmployeeAvatar({ name }) {
  return (
    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#DCFCE7] text-xs font-bold text-[#15803D]">
      {getInitials(name)}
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