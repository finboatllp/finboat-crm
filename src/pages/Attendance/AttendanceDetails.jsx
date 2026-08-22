import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  CalendarDays,
  Clock3,
  User,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Coffee,
  MapPin,
  BriefcaseBusiness,
  Mail,
  Phone,
  Edit3,
} from "lucide-react";

import { useAttendance } from "../../context/AttendanceContext";

export default function AttendanceDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { getAttendanceById } = useAttendance();

  const attendance = getAttendanceById(id);

  /* =====================================================
     NOT FOUND
  ===================================================== */

  if (!attendance) {
    return (
      <div className="w-full min-w-0">
        <div className="mb-5">
          <button
            type="button"
            onClick={() => navigate("/attendance")}
            className="
              inline-flex
              items-center
              gap-2
              text-sm
              font-semibold
              text-gray-500
              transition
              hover:text-[#16A34A]
            "
          >
            <ArrowLeft size={17} />
            Back to Attendance
          </button>
        </div>

        <div
          className="
            flex
            min-h-[400px]
            flex-col
            items-center
            justify-center
            rounded-2xl
            border
            border-gray-200
            bg-white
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
              bg-red-50
              text-red-500
            "
          >
            <AlertCircle size={26} />
          </div>

          <h2
            className="
              mt-4
              text-lg
              font-bold
              text-gray-900
            "
          >
            Attendance Record Not Found
          </h2>

          <p
            className="
              mt-2
              max-w-md
              text-sm
              leading-6
              text-gray-500
            "
          >
            The attendance record you are looking for
            does not exist or may have been removed.
          </p>

          <button
            type="button"
            onClick={() => navigate("/attendance")}
            className="
              mt-5
              inline-flex
              h-10
              items-center
              gap-2
              rounded-xl
              bg-[#16A34A]
              px-5
              text-sm
              font-semibold
              text-white
              transition
              hover:bg-[#15803D]
            "
          >
            <ArrowLeft size={16} />
            Back to Attendance
          </button>
        </div>
      </div>
    );
  }

  /* =====================================================
     DATA
  ===================================================== */

  const employeeName =
    attendance.employeeName ||
    attendance.employee?.name ||
    attendance.name ||
    "Unknown Employee";

  const employeeId =
    attendance.employeeId ||
    attendance.employee?.id ||
    attendance.empId ||
    "—";

  const date =
    attendance.date ||
    attendance.attendanceDate ||
    "—";

  const status =
    attendance.status ||
    "Present";

  const checkIn =
    attendance.checkIn ||
    attendance.inTime ||
    attendance.clockIn ||
    "—";

  const checkOut =
    attendance.checkOut ||
    attendance.outTime ||
    attendance.clockOut ||
    "—";

  const workingHours =
    attendance.workingHours ||
    attendance.hours ||
    calculateWorkingHours(
      checkIn,
      checkOut
    );

  const department =
    attendance.department ||
    attendance.employee?.department ||
    "—";

  const designation =
    attendance.designation ||
    attendance.employee?.designation ||
    "—";

  const email =
    attendance.email ||
    attendance.employee?.email ||
    "—";

  const phone =
    attendance.phone ||
    attendance.employee?.phone ||
    "—";

  const location =
    attendance.location ||
    attendance.workLocation ||
    "Office";

  const remarks =
    attendance.remarks ||
    attendance.note ||
    attendance.notes ||
    "";

  const statusConfig =
    getStatusConfig(status);

  const formattedDate =
    formatDate(date);

  /* =====================================================
     SUMMARY
  ===================================================== */

  const summaryCards = [
    {
      label: "Date",
      value: formattedDate,
      icon: CalendarDays,
    },
    {
      label: "Check In",
      value: checkIn,
      icon: Clock3,
    },
    {
      label: "Check Out",
      value: checkOut,
      icon: Clock3,
    },
    {
      label: "Working Hours",
      value: workingHours,
      icon: BriefcaseBusiness,
    },
  ];

  return (
    <div className="w-full min-w-0">

      {/* =================================================
          HEADER
      ================================================= */}

      <div className="mb-6">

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

            <button
              type="button"
              onClick={() =>
                navigate("/attendance")
              }
              className="
                mb-3
                inline-flex
                items-center
                gap-2
                text-sm
                font-semibold
                text-gray-500
                transition
                hover:text-[#16A34A]
              "
            >
              <ArrowLeft size={17} />
              Back to Attendance
            </button>

            <div
              className="
                flex
                flex-wrap
                items-center
                gap-3
              "
            >

              <h1
                className="
                  text-xl
                  font-bold
                  text-gray-900
                  sm:text-2xl
                "
              >
                Attendance Details
              </h1>

              <span
                className={`
                  inline-flex
                  items-center
                  gap-1.5
                  rounded-full
                  px-3
                  py-1
                  text-xs
                  font-bold
                  ${statusConfig.className}
                `}
              >
                {statusConfig.icon}
                {status}
              </span>

            </div>

            <p
              className="
                mt-1
                text-xs
                text-gray-500
                sm:text-sm
              "
            >
              View complete attendance information
              for this employee.
            </p>

          </div>

          <Link
            to={`/attendance/${attendance.id}/edit`}
            className="
              inline-flex
              h-10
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
              text-gray-700
              shadow-sm
              transition
              hover:border-[#16A34A]
              hover:bg-[#F0FDF4]
              hover:text-[#15803D]
            "
          >
            <Edit3 size={16} />
            Edit Attendance
          </Link>

        </div>

      </div>

      {/* =================================================
          EMPLOYEE PROFILE CARD
      ================================================= */}

      <div
        className="
          mb-5
          overflow-hidden
          rounded-2xl
          border
          border-gray-200
          bg-white
        "
      >

        <div
          className="
            border-b
            border-gray-100
            bg-gradient-to-r
            from-[#F0FDF4]
            to-white
            p-5
            sm:p-6
          "
        >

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

            <div
              className="
                flex
                min-w-0
                items-center
                gap-4
              "
            >

              <EmployeeAvatar
                name={employeeName}
              />

              <div className="min-w-0">

                <h2
                  className="
                    truncate
                    text-lg
                    font-bold
                    text-gray-900
                  "
                >
                  {employeeName}
                </h2>

                <p
                  className="
                    mt-1
                    text-xs
                    font-medium
                    text-gray-400
                  "
                >
                  Employee ID: {employeeId}
                </p>

              </div>

            </div>

            <div
              className="
                flex
                items-center
                gap-2
                text-xs
                text-gray-500
              "
            >
              <MapPin
                size={15}
                className="text-[#16A34A]"
              />
              {location}
            </div>

          </div>

        </div>

        {/* EMPLOYEE INFORMATION */}

        <div
          className="
            grid
            grid-cols-1
            gap-4
            p-5
            sm:grid-cols-2
            lg:grid-cols-4
            sm:p-6
          "
        >

          <InfoItem
            icon={<BriefcaseBusiness size={16} />}
            label="Department"
            value={department}
          />

          <InfoItem
            icon={<User size={16} />}
            label="Designation"
            value={designation}
          />

          <InfoItem
            icon={<Mail size={16} />}
            label="Email"
            value={email}
          />

          <InfoItem
            icon={<Phone size={16} />}
            label="Phone"
            value={phone}
          />

        </div>

      </div>

      {/* =================================================
          SUMMARY CARDS
      ================================================= */}

      <div
        className="
          mb-5
          grid
          grid-cols-1
          gap-3
          sm:grid-cols-2
          xl:grid-cols-4
        "
      >

        {summaryCards.map(
          (item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.label}
                className="
                  rounded-2xl
                  border
                  border-gray-200
                  bg-white
                  p-4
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
                      shrink-0
                      items-center
                      justify-center
                      rounded-xl
                      bg-[#F0FDF4]
                      text-[#16A34A]
                    "
                  >
                    <Icon size={18} />
                  </div>

                  <div className="min-w-0">

                    <p
                      className="
                        text-[11px]
                        font-semibold
                        uppercase
                        tracking-wide
                        text-gray-400
                      "
                    >
                      {item.label}
                    </p>

                    <p
                      className="
                        mt-1
                        truncate
                        text-sm
                        font-bold
                        text-gray-800
                      "
                    >
                      {item.value}
                    </p>

                  </div>

                </div>

              </div>
            );
          }
        )}

      </div>

      {/* =================================================
          ATTENDANCE TIMELINE
      ================================================= */}

      <div
        className="
          mb-5
          rounded-2xl
          border
          border-gray-200
          bg-white
          p-5
          sm:p-6
        "
      >

        <div className="mb-5">

          <h2
            className="
              text-base
              font-bold
              text-gray-900
            "
          >
            Attendance Timeline
          </h2>

          <p
            className="
              mt-1
              text-xs
              text-gray-400
            "
          >
            Daily attendance activity.
          </p>

        </div>

        <div className="space-y-5">

          <TimelineItem
            icon={
              <CheckCircle2 size={18} />
            }
            title="Check In"
            value={checkIn}
            description={
              checkIn !== "—"
                ? "Employee checked in."
                : "Check-in time not available."
            }
            positive
          />

          <TimelineItem
            icon={
              <Clock3 size={18} />
            }
            title="Working Period"
            value={workingHours}
            description="Total recorded working hours."
          />

          <TimelineItem
            icon={
              <CheckCircle2 size={18} />
            }
            title="Check Out"
            value={checkOut}
            description={
              checkOut !== "—"
                ? "Employee checked out."
                : "Check-out time not available."
            }
          />

        </div>

      </div>

      {/* =================================================
          REMARKS
      ================================================= */}

      <div
        className="
          rounded-2xl
          border
          border-gray-200
          bg-white
          p-5
          sm:p-6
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
              bg-gray-100
              text-gray-500
            "
          >
            <Coffee size={18} />
          </div>

          <div>

            <h2
              className="
                text-base
                font-bold
                text-gray-900
              "
            >
              Remarks
            </h2>

            <p
              className="
                mt-0.5
                text-xs
                text-gray-400
              "
            >
              Additional attendance notes.
            </p>

          </div>

        </div>

        <div
          className="
            mt-4
            rounded-xl
            bg-gray-50
            p-4
          "
        >

          {remarks ? (
            <p
              className="
                text-sm
                leading-6
                text-gray-600
              "
            >
              {remarks}
            </p>
          ) : (
            <p
              className="
                text-sm
                text-gray-400
              "
            >
              No remarks added for this attendance
              record.
            </p>
          )}

        </div>

      </div>

    </div>
  );
}

/* =========================================================
   EMPLOYEE AVATAR
========================================================= */

function EmployeeAvatar({ name }) {
  return (
    <div
      className="
        flex
        h-14
        w-14
        shrink-0
        items-center
        justify-center
        rounded-2xl
        bg-[#DCFCE7]
        text-base
        font-extrabold
        text-[#15803D]
      "
    >
      {getInitials(name)}
    </div>
  );
}

/* =========================================================
   INFO ITEM
========================================================= */

function InfoItem({
  icon,
  label,
  value,
}) {
  return (
    <div
      className="
        rounded-xl
        border
        border-gray-100
        bg-gray-50
        p-3.5
      "
    >

      <div
        className="
          flex
          items-center
          gap-2
          text-gray-400
        "
      >
        {icon}

        <span
          className="
            text-[10px]
            font-bold
            uppercase
            tracking-wide
          "
        >
          {label}
        </span>
      </div>

      <p
        className="
          mt-2
          truncate
          text-sm
          font-semibold
          text-gray-700
        "
        title={value}
      >
        {value}
      </p>

    </div>
  );
}

/* =========================================================
   TIMELINE ITEM
========================================================= */

function TimelineItem({
  icon,
  title,
  value,
  description,
  positive = false,
}) {
  return (
    <div className="flex gap-4">

      <div className="flex flex-col items-center">

        <div
          className={`
            flex
            h-10
            w-10
            shrink-0
            items-center
            justify-center
            rounded-full
            ${
              positive
                ? "bg-[#DCFCE7] text-[#16A34A]"
                : "bg-gray-100 text-gray-500"
            }
          `}
        >
          {icon}
        </div>

        <div
          className="
            mt-2
            h-full
            w-px
            bg-gray-100
          "
        />

      </div>

      <div
        className="
          min-w-0
          flex-1
          pb-4
        "
      >

        <div
          className="
            flex
            flex-wrap
            items-center
            justify-between
            gap-2
          "
        >

          <h3
            className="
              text-sm
              font-bold
              text-gray-800
            "
          >
            {title}
          </h3>

          <span
            className="
              text-sm
              font-bold
              text-gray-700
            "
          >
            {value}
          </span>

        </div>

        <p
          className="
            mt-1
            text-xs
            leading-5
            text-gray-400
          "
        >
          {description}
        </p>

      </div>

    </div>
  );
}

/* =========================================================
   STATUS CONFIG
========================================================= */

function getStatusConfig(status) {
  const normalized =
    String(status || "")
      .trim()
      .toLowerCase();

  switch (normalized) {
    case "present":
      return {
        className:
          "bg-green-50 text-green-700",
        icon: (
          <CheckCircle2 size={13} />
        ),
      };

    case "absent":
      return {
        className:
          "bg-red-50 text-red-700",
        icon: (
          <XCircle size={13} />
        ),
      };

    case "late":
      return {
        className:
          "bg-yellow-50 text-yellow-700",
        icon: (
          <AlertCircle size={13} />
        ),
      };

    case "half day":
    case "half-day":
      return {
        className:
          "bg-orange-50 text-orange-700",
        icon: (
          <Clock3 size={13} />
        ),
      };

    case "leave":
      return {
        className:
          "bg-purple-50 text-purple-700",
        icon: (
          <Coffee size={13} />
        ),
      };

    default:
      return {
        className:
          "bg-gray-100 text-gray-600",
        icon: (
          <AlertCircle size={13} />
        ),
      };
  }
}

/* =========================================================
   DATE FORMAT
========================================================= */

function formatDate(value) {
  if (!value || value === "—") {
    return "—";
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return String(value);
  }

  return date.toLocaleDateString(
    "en-IN",
    {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }
  );
}

/* =========================================================
   WORKING HOURS
========================================================= */

function calculateWorkingHours(
  checkIn,
  checkOut
) {
  if (
    !checkIn ||
    !checkOut ||
    checkIn === "—" ||
    checkOut === "—"
  ) {
    return "—";
  }

  const start =
    parseTime(checkIn);

  const end =
    parseTime(checkOut);

  if (
    start === null ||
    end === null ||
    end < start
  ) {
    return "—";
  }

  const difference =
    end - start;

  const hours =
    Math.floor(
      difference / 60
    );

  const minutes =
    difference % 60;

  return `${hours}h ${String(
    minutes
  ).padStart(2, "0")}m`;
}

/* =========================================================
   PARSE TIME
========================================================= */

function parseTime(value) {
  const match =
    String(value)
      .trim()
      .match(
        /^(\d{1,2}):(\d{2})\s*(AM|PM)?$/i
      );

  if (!match) {
    return null;
  }

  let hours =
    Number(match[1]);

  const minutes =
    Number(match[2]);

  const modifier =
    match[3]?.toUpperCase();

  if (
    minutes < 0 ||
    minutes > 59
  ) {
    return null;
  }

  if (modifier === "AM") {
    if (hours === 12) {
      hours = 0;
    }
  }

  if (modifier === "PM") {
    if (hours !== 12) {
      hours += 12;
    }
  }

  if (
    hours < 0 ||
    hours > 23
  ) {
    return null;
  }

  return (
    hours * 60 +
    minutes
  );
}

/* =========================================================
   INITIALS
========================================================= */

function getInitials(name) {
  if (!name) {
    return "EM";
  }

  const words =
    String(name)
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