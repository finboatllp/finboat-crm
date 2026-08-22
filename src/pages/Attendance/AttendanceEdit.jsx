import { useEffect, useState } from "react";
import { ArrowLeft, Save, CalendarDays } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import { useAttendance } from "../../context/AttendanceContext";

export default function AttendanceEdit() {
  const navigate = useNavigate();
  const { id } = useParams();

  const {
    getAttendanceById,
    updateAttendance,
  } = useAttendance();

  const [attendance, setAttendance] = useState(null);

  const [formData, setFormData] = useState({
    employeeId: "",
    employeeName: "",
    date: "",
    status: "Present",
    checkIn: "",
    checkOut: "",
    remarks: "",
  });

  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  /* =====================================================
     LOAD ATTENDANCE
  ===================================================== */

  useEffect(() => {
    const record = getAttendanceById(id);

    if (!record) {
      navigate("/attendance");
      return;
    }

    setAttendance(record);

    setFormData({
      employeeId: record.employeeId || "",
      employeeName: record.employeeName || "",
      date: record.date || "",
      status: record.status || "Present",
      checkIn: toInputTime(record.checkIn),
      checkOut: toInputTime(record.checkOut),
      remarks: record.remarks || "",
    });
  }, [id, getAttendanceById, navigate]);

  useEffect(() => {
    if (["Absent", "Leave", "Holiday"].includes(formData.status)) {
      setFormData((previous) => ({
        ...previous,
        checkIn: "",
        checkOut: "",
      }));
    }
  }, [formData.status]);

  /* =====================================================
     INPUT CHANGE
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
     VALIDATION
  ===================================================== */

  const validate = () => {
    const newErrors = {};

    if (!formData.date) {
      newErrors.date = "Date is required.";
    }

    if (!formData.status) {
      newErrors.status = "Status is required.";
    }

    const requiresTime = [
      "Present",
      "Late",
      "Half Day",
    ].includes(formData.status);

    if (requiresTime && !formData.checkIn) {
      newErrors.checkIn = "Check-in time is required.";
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
     SAVE
  ===================================================== */

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!validate()) {
      return;
    }

    setSaving(true);

    const updatedAttendance = {
      ...attendance,
      ...formData,
      updatedAt: new Date().toISOString(),
    };

    updateAttendance(
      id,
      updatedAttendance
    );

    setSaving(false);

    navigate(`/attendance/${id}`);
  };

  /* =====================================================
     LOADING
  ===================================================== */

  if (!attendance) {
    return (
      <div className="flex min-h-[300px] items-center justify-center">
        <p className="text-sm text-gray-500">
          Loading attendance...
        </p>
      </div>
    );
  }

  /* =====================================================
     UI
  ===================================================== */

  return (
    <div className="w-full min-w-0">

      {/* HEADER */}

      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

        <div className="flex items-center gap-3">

          <button
            type="button"
            onClick={() =>
              navigate(`/attendance/${id}`)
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
            <h1 className="text-xl font-bold text-gray-900 sm:text-2xl">
              Edit Attendance
            </h1>

            <p className="mt-1 text-xs text-gray-500 sm:text-sm">
              Update attendance information.
            </p>
          </div>

        </div>

      </div>

      {/* FORM */}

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

        {/* EMPLOYEE */}

        <div className="mb-6">

          <h2 className="text-sm font-bold text-gray-800">
            Employee Information
          </h2>

          <p className="mt-1 text-xs text-gray-400">
            Employee details for this attendance record.
          </p>

        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

          {/* EMPLOYEE ID */}

          <div>
            <label className="mb-2 block text-xs font-semibold text-gray-600">
              Employee ID
            </label>

            <input
              type="text"
              value={formData.employeeId}
              disabled
              className="
                h-11
                w-full
                rounded-xl
                border
                border-gray-200
                bg-gray-50
                px-4
                text-sm
                text-gray-500
                outline-none
              "
            />
          </div>

          {/* EMPLOYEE NAME */}

          <div>
            <label className="mb-2 block text-xs font-semibold text-gray-600">
              Employee Name
            </label>

            <input
              type="text"
              value={formData.employeeName}
              disabled
              className="
                h-11
                w-full
                rounded-xl
                border
                border-gray-200
                bg-gray-50
                px-4
                text-sm
                text-gray-500
                outline-none
              "
            />
          </div>

        </div>

        {/* ATTENDANCE */}

        <div className="mb-6 mt-8">

          <h2 className="text-sm font-bold text-gray-800">
            Attendance Details
          </h2>

          <p className="mt-1 text-xs text-gray-400">
            Update date, status and working hours.
          </p>

        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

          {/* DATE */}

          <div>
            <label className="mb-2 block text-xs font-semibold text-gray-600">
              Date
              <span className="ml-1 text-red-500">*</span>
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
                  transition
                  ${
                    errors.date
                      ? "border-red-300 focus:border-red-500"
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
            <label className="mb-2 block text-xs font-semibold text-gray-600">
              Status
              <span className="ml-1 text-red-500">*</span>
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
            <label className="mb-2 block text-xs font-semibold text-gray-600">
              Check In
              {formData.status === "Present" && (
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
                formData.status === "Absent" ||
                formData.status === "Leave" ||
                formData.status === "Holiday"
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
                    ? "border-red-300 bg-white"
                    : "border-gray-200 bg-white"
                }
                disabled:cursor-not-allowed
                disabled:bg-gray-50
                disabled:text-gray-400
                focus:border-[#16A34A]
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
            <label className="mb-2 block text-xs font-semibold text-gray-600">
              Check Out
            </label>

            <input
              type="time"
              name="checkOut"
              value={formData.checkOut}
              onChange={handleChange}
              disabled={
                formData.status === "Absent" ||
                formData.status === "Leave" ||
                formData.status === "Holiday"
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
                  errors.checkOut
                    ? "border-red-300 bg-white"
                    : "border-gray-200 bg-white"
                }
                disabled:cursor-not-allowed
                disabled:bg-gray-50
                disabled:text-gray-400
                focus:border-[#16A34A]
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

            <label className="mb-2 block text-xs font-semibold text-gray-600">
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

        {/* ACTIONS */}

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
              navigate(`/attendance/${id}`)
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
              : "Save Changes"}
          </button>

        </div>

      </form>

    </div>
  );
}

function toInputTime(value) {
  if (!value) return "";

  const match = String(value)
    .trim()
    .match(/^(\d{1,2}):(\d{2})\s*(AM|PM)?$/i);

  if (!match) return "";

  let hours = Number(match[1]);
  const modifier = match[3]?.toUpperCase();

  if (modifier === "AM" && hours === 12) hours = 0;
  if (modifier === "PM" && hours !== 12) hours += 12;

  return `${String(hours).padStart(2, "0")}:${match[2]}`;
}