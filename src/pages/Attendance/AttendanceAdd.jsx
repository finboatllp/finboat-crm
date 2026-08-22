import { useEffect, useState } from "react";
import {
  ArrowLeft,
  CalendarDays,
  Save,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAttendance } from "../../context/AttendanceContext";

export default function AttendanceAdd() {
  const navigate = useNavigate();

  const {
    addAttendance,
    employees = [],
  } = useAttendance();

  const [formData, setFormData] = useState({
    employeeId: "",
    employeeName: "",
    date: new Date().toISOString().split("T")[0],
    status: "Present",
    checkIn: "09:00",
    checkOut: "18:00",
    remarks: "",
  });

  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  /* =====================================================
     EMPLOYEE OPTIONS
  ===================================================== */

  const employeeList = Array.isArray(employees)
    ? employees
    : [];

  /* =====================================================
     CHANGE HANDLER
  ===================================================== */

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: "",
    }));
  };

  /* =====================================================
     EMPLOYEE CHANGE
  ===================================================== */

  const handleEmployeeChange = (event) => {
    const employeeId = event.target.value;

    const employee = employeeList.find(
      (item) =>
        String(item.id) === String(employeeId) ||
        String(item.employeeId) === String(employeeId)
    );

    setFormData((previous) => ({
      ...previous,
      employeeId,
      employeeName:
        employee?.fullName ||
        employee?.name ||
        "",
    }));

    setErrors((previous) => ({
      ...previous,
      employeeId: "",
    }));
  };

  /* =====================================================
     STATUS CHANGE
  ===================================================== */

  useEffect(() => {
    if (
      formData.status === "Absent" ||
      formData.status === "Leave" ||
      formData.status === "Holiday"
    ) {
      setFormData((previous) => ({
        ...previous,
        checkIn: "",
        checkOut: "",
      }));
    }

    if (
      formData.status === "Present" &&
      !formData.checkIn
    ) {
      setFormData((previous) => ({
        ...previous,
        checkIn: "09:00",
        checkOut: "18:00",
      }));
    }
  }, [formData.status]);

  /* =====================================================
     VALIDATION
  ===================================================== */

  const validateForm = () => {
    const newErrors = {};

    if (!formData.employeeId) {
      newErrors.employeeId =
        "Please select an employee.";
    }

    if (!formData.date) {
      newErrors.date = "Date is required.";
    }

    if (!formData.status) {
      newErrors.status =
        "Attendance status is required.";
    }

    const requiresTime =
      formData.status === "Present" ||
      formData.status === "Late" ||
      formData.status === "Half Day";

    if (requiresTime && !formData.checkIn) {
      newErrors.checkIn =
        "Check-in time is required.";
    }

    if (
      requiresTime &&
      formData.checkIn &&
      formData.checkOut &&
      formData.checkOut < formData.checkIn
    ) {
      newErrors.checkOut =
        "Check-out cannot be before check-in.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  /* =====================================================
     SUBMIT
  ===================================================== */

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!validateForm()) {
      return;
    }

    setSaving(true);

    const newAttendance = {
      ...formData,
      id: `ATT-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };

    addAttendance(newAttendance);

    setSaving(false);

    navigate("/attendance");
  };

  /* =====================================================
     UI
  ===================================================== */

  return (
    <div className="w-full min-w-0">

      {/* =================================================
          HEADER
      ================================================= */}

      <div className="mb-6">

        <div className="flex items-center gap-3">

          <button
            type="button"
            onClick={() =>
              navigate("/attendance")
            }
            className="
              flex
              h-10
              w-10
              shrink-0
              items-center
              justify-center
              rounded-xl
              border
              border-gray-200
              bg-white
              text-gray-500
              transition
              hover:border-[#16A34A]
              hover:text-[#16A34A]
            "
          >
            <ArrowLeft size={18} />
          </button>

          <div>
            <h1
              className="
                text-xl
                font-bold
                text-gray-900
                sm:text-2xl
              "
            >
              Add Attendance
            </h1>

            <p
              className="
                mt-1
                text-xs
                text-gray-500
                sm:text-sm
              "
            >
              Create a new employee attendance
              record.
            </p>
          </div>

        </div>

      </div>

      {/* =================================================
          FORM
      ================================================= */}

      <form
        onSubmit={handleSubmit}
        className="
          rounded-2xl
          border
          border-gray-200
          bg-white
          p-5
          shadow-sm
          sm:p-6
        "
      >

        {/* =================================================
            EMPLOYEE SECTION
        ================================================= */}

        <div className="mb-6">

          <h2
            className="
              text-sm
              font-bold
              text-gray-800
            "
          >
            Employee Information
          </h2>

          <p
            className="
              mt-1
              text-xs
              text-gray-400
            "
          >
            Select the employee for this
            attendance record.
          </p>

        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

          {/* EMPLOYEE */}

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
              Employee
              <span className="ml-1 text-red-500">
                *
              </span>
            </label>

            {employeeList.length > 0 ? (
              <select
                name="employeeId"
                value={formData.employeeId}
                onChange={handleEmployeeChange}
                className={`
                  h-11
                  w-full
                  rounded-xl
                  border
                  bg-white
                  px-4
                  text-sm
                  text-gray-700
                  outline-none
                  transition
                  ${
                    errors.employeeId
                      ? "border-red-300"
                      : "border-gray-200 focus:border-[#16A34A]"
                  }
                `}
              >

                <option value="">
                  Select Employee
                </option>

                {employeeList.map((employee) => {
                  const employeeId =
                    employee.id ||
                    employee.employeeId;

                  const employeeName =
                    employee.fullName ||
                    employee.name ||
                    "Unknown Employee";

                  return (
                    <option
                      key={employeeId}
                      value={employeeId}
                    >
                      {employeeName}
                      {employeeId
                        ? ` (${employeeId})`
                        : ""}
                    </option>
                  );
                })}

              </select>
            ) : (
              <div
                className="
                  rounded-xl
                  border
                  border-yellow-200
                  bg-yellow-50
                  p-3
                "
              >
                <p
                  className="
                    text-xs
                    font-semibold
                    text-yellow-700
                  "
                >
                  No employees available.
                </p>

                <button
                  type="button"
                  onClick={() =>
                    navigate("/employees/add")
                  }
                  className="
                    mt-2
                    text-xs
                    font-bold
                    text-[#15803D]
                    underline
                  "
                >
                  Add Employee
                </button>
              </div>
            )}

            {errors.employeeId && (
              <p className="mt-1 text-xs text-red-500">
                {errors.employeeId}
              </p>
            )}

          </div>

          {/* EMPLOYEE NAME */}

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
              Employee Name
            </label>

            <input
              type="text"
              value={
                formData.employeeName
              }
              readOnly
              placeholder="Employee name"
              className="
                h-11
                w-full
                rounded-xl
                border
                border-gray-200
                bg-gray-50
                px-4
                text-sm
                text-gray-600
                outline-none
              "
            />

          </div>

        </div>

        {/* =================================================
            ATTENDANCE SECTION
        ================================================= */}

        <div className="mb-6 mt-8">

          <h2
            className="
              text-sm
              font-bold
              text-gray-800
            "
          >
            Attendance Details
          </h2>

          <p
            className="
              mt-1
              text-xs
              text-gray-400
            "
          >
            Enter attendance date, status and
            working hours.
          </p>

        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

          {/* DATE */}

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
              Date
              <span className="ml-1 text-red-500">
                *
              </span>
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
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                className={`
                  h-11
                  w-full
                  rounded-xl
                  border
                  bg-white
                  pl-10
                  pr-4
                  text-sm
                  text-gray-700
                  outline-none
                  ${
                    errors.date
                      ? "border-red-300"
                      : "border-gray-200 focus:border-[#16A34A]"
                  }
                `}
              />

            </div>

            {errors.date && (
              <p className="mt-1 text-xs text-red-500">
                {errors.date}
              </p>
            )}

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
              <span className="ml-1 text-red-500">
                *
              </span>
            </label>

            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className={`
                h-11
                w-full
                rounded-xl
                border
                bg-white
                px-4
                text-sm
                text-gray-700
                outline-none
                ${
                  errors.status
                    ? "border-red-300"
                    : "border-gray-200 focus:border-[#16A34A]"
                }
              `}
            >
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

            {errors.status && (
              <p className="mt-1 text-xs text-red-500">
                {errors.status}
              </p>
            )}

          </div>

          {/* CHECK IN */}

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
              Check In

              {(formData.status ===
                "Present" ||
                formData.status ===
                  "Late" ||
                formData.status ===
                  "Half Day") && (
                <span className="ml-1 text-red-500">
                  *
                </span>
              )}
            </label>

            <input
              type="time"
              name="checkIn"
              value={formData.checkIn}
              onChange={handleChange}
              disabled={
                formData.status ===
                  "Absent" ||
                formData.status ===
                  "Leave" ||
                formData.status ===
                  "Holiday"
              }
              className={`
                h-11
                w-full
                rounded-xl
                border
                px-4
                text-sm
                outline-none
                ${
                  errors.checkIn
                    ? "border-red-300"
                    : "border-gray-200 focus:border-[#16A34A]"
                }
                disabled:cursor-not-allowed
                disabled:bg-gray-50
                disabled:text-gray-400
              `}
            />

            {errors.checkIn && (
              <p className="mt-1 text-xs text-red-500">
                {errors.checkIn}
              </p>
            )}

          </div>

          {/* CHECK OUT */}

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
              Check Out
            </label>

            <input
              type="time"
              name="checkOut"
              value={formData.checkOut}
              onChange={handleChange}
              disabled={
                formData.status ===
                  "Absent" ||
                formData.status ===
                  "Leave" ||
                formData.status ===
                  "Holiday"
              }
              className={`
                h-11
                w-full
                rounded-xl
                border
                border-gray-200
                px-4
                text-sm
                outline-none
                focus:border-[#16A34A]
                disabled:cursor-not-allowed
                disabled:bg-gray-50
                disabled:text-gray-400
              `}
            />

            {errors.checkOut && (
              <p className="mt-1 text-xs text-red-500">
                {errors.checkOut}
              </p>
            )}

          </div>

          {/* REMARKS */}

          <div className="md:col-span-2">

            <label
              className="
                mb-2
                block
                text-xs
                font-semibold
                text-gray-600
              "
            >
              Remarks
            </label>

            <textarea
              name="remarks"
              value={formData.remarks}
              onChange={handleChange}
              rows={4}
              placeholder="Enter remarks..."
              className="
                w-full
                resize-none
                rounded-xl
                border
                border-gray-200
                bg-white
                px-4
                py-3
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

        </div>

        {/* =================================================
            ACTIONS
        ================================================= */}

        <div
          className="
            mt-8
            flex
            flex-col-reverse
            gap-3
            border-t
            border-gray-100
            pt-5
            sm:flex-row
            sm:justify-end
          "
        >

          <button
            type="button"
            onClick={() =>
              navigate("/attendance")
            }
            className="
              inline-flex
              h-11
              items-center
              justify-center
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
            type="submit"
            disabled={saving}
            className="
              inline-flex
              h-11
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
              disabled:cursor-not-allowed
              disabled:opacity-60
            "
          >
            <Save size={17} />

            {saving
              ? "Saving..."
              : "Save Attendance"}
          </button>

        </div>

      </form>

    </div>
  );
}