
import { useMemo, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  CalendarDays,
  Users,
  CheckCircle2,
  XCircle,
  Clock3,
  BriefcaseBusiness,
} from "lucide-react";
import { useAttendance } from "../../context/AttendanceContext";

export default function AttendanceCalendar() {
  const { attendance = [] } = useAttendance();

  const attendanceList = Array.isArray(attendance)
    ? attendance
    : [];

  const [currentDate, setCurrentDate] = useState(
    new Date()
  );

  const [selectedDate, setSelectedDate] =
    useState(null);

  /* =====================================================
     CURRENT MONTH
  ===================================================== */

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const monthName = currentDate.toLocaleDateString(
    "en-IN",
    {
      month: "long",
      year: "numeric",
    }
  );

  /* =====================================================
     MONTH DAYS
  ===================================================== */

  const daysInMonth = new Date(
    year,
    month + 1,
    0
  ).getDate();

  const firstDay = new Date(
    year,
    month,
    1
  ).getDay();

  /*
    Convert Sunday based index to Monday based index.
    Monday = 0
    Sunday = 6
  */

  const startingDay =
    firstDay === 0 ? 6 : firstDay - 1;

  /* =====================================================
     DATE HELPERS
  ===================================================== */

  const formatDateKey = (
    selectedYear,
    selectedMonth,
    day
  ) => {
    const monthNumber = String(
      selectedMonth + 1
    ).padStart(2, "0");

    const dayNumber = String(day).padStart(
      2,
      "0"
    );

    return `${selectedYear}-${monthNumber}-${dayNumber}`;
  };

  const normalizeDate = (value) => {
    if (!value) return "";

    const stringValue = String(value);

    /*
      Handles:
      YYYY-MM-DD
      YYYY-MM-DDTHH:mm:ss
    */

    if (
      /^\d{4}-\d{2}-\d{2}/.test(
        stringValue
      )
    ) {
      return stringValue.substring(0, 10);
    }

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
      return "";
    }

    return formatDateKey(
      date.getFullYear(),
      date.getMonth(),
      date.getDate()
    );
  };

  /* =====================================================
     GET ATTENDANCE FOR DATE
  ===================================================== */

  const getAttendanceForDate = (dateKey) => {
    return attendanceList.filter((item) => {
      const itemDate =
        item.date ||
        item.attendanceDate ||
        item.createdAt;

      return (
        normalizeDate(itemDate) === dateKey
      );
    });
  };

  /* =====================================================
     STATUS COUNT
  ===================================================== */

  const getStatusCount = (
    records,
    status
  ) => {
    return records.filter(
      (item) =>
        String(item.status || "")
          .toLowerCase() ===
        status.toLowerCase()
    ).length;
  };

  /* =====================================================
     MONTHLY SUMMARY
  ===================================================== */

  const monthlyRecords = useMemo(() => {
    return attendanceList.filter((item) => {
      const itemDate =
        item.date ||
        item.attendanceDate ||
        item.createdAt;

      const normalized =
        normalizeDate(itemDate);

      return normalized.startsWith(
        `${year}-${String(
          month + 1
        ).padStart(2, "0")}`
      );
    });
  }, [
    attendanceList,
    year,
    month,
  ]);

  const totalPresent = getStatusCount(
    monthlyRecords,
    "Present"
  );

  const totalAbsent = getStatusCount(
    monthlyRecords,
    "Absent"
  );

  const totalLate = getStatusCount(
    monthlyRecords,
    "Late"
  );

  const totalLeave = getStatusCount(
    monthlyRecords,
    "Leave"
  );

  /* =====================================================
     NAVIGATION
  ===================================================== */

  const goToPreviousMonth = () => {
    setCurrentDate(
      new Date(year, month - 1, 1)
    );
    setSelectedDate(null);
  };

  const goToNextMonth = () => {
    setCurrentDate(
      new Date(year, month + 1, 1)
    );
    setSelectedDate(null);
  };

  const goToToday = () => {
    const today = new Date();

    setCurrentDate(
      new Date(
        today.getFullYear(),
        today.getMonth(),
        1
      )
    );

    setSelectedDate(
      formatDateKey(
        today.getFullYear(),
        today.getMonth(),
        today.getDate()
      )
    );
  };

  /* =====================================================
     SELECTED DATE RECORDS
  ===================================================== */

  const selectedRecords = selectedDate
    ? getAttendanceForDate(selectedDate)
    : [];

  /* =====================================================
     CALENDAR CELLS
  ===================================================== */

  const calendarCells = [];

  for (
    let i = 0;
    i < startingDay;
    i++
  ) {
    calendarCells.push(null);
  }

  for (
    let day = 1;
    day <= daysInMonth;
    day++
  ) {
    calendarCells.push(day);
  }

  /* =====================================================
     TODAY
  ===================================================== */

  const today = new Date();

  const todayKey = formatDateKey(
    today.getFullYear(),
    today.getMonth(),
    today.getDate()
  );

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
            Attendance Calendar
          </h1>

          <p
            className="
              mt-1
              text-xs
              text-gray-500
              sm:text-sm
            "
          >
            View employee attendance
            month-wise on a calendar.
          </p>

        </div>

        <button
          type="button"
          onClick={goToToday}
          className="
            inline-flex
            h-10
            w-full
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
            transition
            hover:border-[#16A34A]
            hover:bg-[#F0FDF4]
            hover:text-[#15803D]
            sm:w-auto
          "
        >
          <CalendarDays size={17} />
          Today
        </button>

      </div>

      {/* =================================================
          SUMMARY
      ================================================= */}

      <div
        className="
          mb-6
          grid
          grid-cols-2
          gap-3
          lg:grid-cols-4
        "
      >

        <SummaryCard
          icon={<CheckCircle2 size={19} />}
          title="Present"
          value={totalPresent}
        />

        <SummaryCard
          icon={<XCircle size={19} />}
          title="Absent"
          value={totalAbsent}
        />

        <SummaryCard
          icon={<Clock3 size={19} />}
          title="Late"
          value={totalLate}
        />

        <SummaryCard
          icon={<BriefcaseBusiness size={19} />}
          title="Leave"
          value={totalLeave}
        />

      </div>

      {/* =================================================
          CALENDAR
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

        {/* CALENDAR HEADER */}

        <div
          className="
            flex
            flex-col
            gap-4
            border-b
            border-gray-100
            px-4
            py-4
            sm:flex-row
            sm:items-center
            sm:justify-between
            sm:px-5
          "
        >

          <div
            className="
              flex
              items-center
              justify-between
              gap-3
            "
          >

            <button
              type="button"
              onClick={
                goToPreviousMonth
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
                text-gray-500
                transition
                hover:bg-gray-50
              "
            >
              <ChevronLeft size={18} />
            </button>

            <h2
              className="
                min-w-[150px]
                text-center
                text-base
                font-bold
                text-gray-800
                sm:text-lg
              "
            >
              {monthName}
            </h2>

            <button
              type="button"
              onClick={
                goToNextMonth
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
                text-gray-500
                transition
                hover:bg-gray-50
              "
            >
              <ChevronRight size={18} />
            </button>

          </div>

          {/* LEGEND */}

          <div
            className="
              flex
              flex-wrap
              items-center
              gap-3
              text-xs
            "
          >

            <Legend
              className="bg-green-500"
              label="Present"
            />

            <Legend
              className="bg-red-500"
              label="Absent"
            />

            <Legend
              className="bg-yellow-500"
              label="Late"
            />

            <Legend
              className="bg-blue-500"
              label="Leave"
            />

          </div>

        </div>

        {/* CALENDAR BODY */}

        <div className="p-3 sm:p-5">

          {/* WEEK DAYS */}

          <div
            className="
              mb-2
              grid
              grid-cols-7
              gap-1
              sm:gap-2
            "
          >

            {[
              "Mon",
              "Tue",
              "Wed",
              "Thu",
              "Fri",
              "Sat",
              "Sun",
            ].map((day) => (
              <div
                key={day}
                className="
                  py-2
                  text-center
                  text-[10px]
                  font-bold
                  uppercase
                  tracking-wide
                  text-gray-400
                  sm:text-xs
                "
              >
                {day}
              </div>
            ))}

          </div>

          {/* DAYS */}

          <div
            className="
              grid
              grid-cols-7
              gap-1
              sm:gap-2
            "
          >

            {calendarCells.map(
              (day, index) => {

                if (!day) {
                  return (
                    <div
                      key={`empty-${index}`}
                      className="
                        min-h-[75px]
                        rounded-lg
                        bg-gray-50/50
                        sm:min-h-[105px]
                      "
                    />
                  );
                }

                const dateKey =
                  formatDateKey(
                    year,
                    month,
                    day
                  );

                const records =
                  getAttendanceForDate(
                    dateKey
                  );

                const present =
                  getStatusCount(
                    records,
                    "Present"
                  );

                const absent =
                  getStatusCount(
                    records,
                    "Absent"
                  );

                const late =
                  getStatusCount(
                    records,
                    "Late"
                  );

                const leave =
                  getStatusCount(
                    records,
                    "Leave"
                  );

                const halfDay =
                  getStatusCount(
                    records,
                    "Half Day"
                  );

                const isToday =
                  dateKey === todayKey;

                const isSelected =
                  dateKey === selectedDate;

                return (
                  <button
                    type="button"
                    key={dateKey}
                    onClick={() =>
                      setSelectedDate(
                        dateKey
                      )
                    }
                    className={`
                      min-h-[75px]
                      rounded-lg
                      border
                      p-1.5
                      text-left
                      transition
                      hover:border-[#16A34A]
                      hover:bg-[#F0FDF4]
                      sm:min-h-[105px]
                      sm:p-2
                      ${
                        isSelected
                          ? "border-[#16A34A] bg-[#F0FDF4]"
                          : "border-gray-100 bg-white"
                      }
                    `}
                  >

                    {/* DAY NUMBER */}

                    <div
                      className="
                        flex
                        items-center
                        justify-between
                      "
                    >

                      <span
                        className={`
                          flex
                          h-6
                          w-6
                          items-center
                          justify-center
                          rounded-full
                          text-xs
                          font-bold
                          sm:h-7
                          sm:w-7
                          sm:text-sm
                          ${
                            isToday
                              ? "bg-[#16A34A] text-white"
                              : "text-gray-700"
                          }
                        `}
                      >
                        {day}
                      </span>

                      {records.length > 0 && (
                        <span
                          className="
                            text-[9px]
                            font-semibold
                            text-gray-400
                            sm:text-[10px]
                          "
                        >
                          {records.length}
                        </span>
                      )}

                    </div>

                    {/* STATUS */}

                    {records.length > 0 && (
                      <div
                        className="
                          mt-2
                          space-y-1
                        "
                      >

                        {present > 0 && (
                          <StatusLine
                            label="P"
                            value={present}
                            className="bg-green-100 text-green-700"
                          />
                        )}

                        {absent > 0 && (
                          <StatusLine
                            label="A"
                            value={absent}
                            className="bg-red-100 text-red-700"
                          />
                        )}

                        {late > 0 && (
                          <StatusLine
                            label="L"
                            value={late}
                            className="bg-yellow-100 text-yellow-700"
                          />
                        )}

                        {leave > 0 && (
                          <StatusLine
                            label="LV"
                            value={leave}
                            className="bg-blue-100 text-blue-700"
                          />
                        )}

                        {halfDay > 0 && (
                          <StatusLine
                            label="HD"
                            value={halfDay}
                            className="bg-orange-100 text-orange-700"
                          />
                        )}

                      </div>
                    )}

                    {records.length === 0 && (
                      <p
                        className="
                          mt-4
                          hidden
                          text-[10px]
                          text-gray-300
                          sm:block
                        "
                      >
                        No records
                      </p>
                    )}

                  </button>
                );
              }
            )}

          </div>

        </div>

      </div>

      {/* =================================================
          SELECTED DATE
      ================================================= */}

      {selectedDate && (
        <div
          className="
            mt-6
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
              flex
              flex-col
              gap-2
              border-b
              border-gray-100
              px-5
              py-5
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
                Attendance Details
              </h2>

              <p
                className="
                  mt-1
                  text-xs
                  text-gray-400
                "
              >
                {formatDisplayDate(
                  selectedDate
                )}
              </p>

            </div>

            <div
              className="
                flex
                items-center
                gap-2
                text-xs
                font-semibold
                text-gray-500
              "
            >
              <Users size={15} />
              {selectedRecords.length}{" "}
              Records
            </div>

          </div>

          {selectedRecords.length > 0 ? (
            <div
              className="
                divide-y
                divide-gray-100
              "
            >

              {selectedRecords.map(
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

                  return (
                    <div
                      key={item.id}
                      className="
                        flex
                        flex-col
                        gap-3
                        px-5
                        py-4
                        sm:flex-row
                        sm:items-center
                        sm:justify-between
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

                        <div>

                          <p
                            className="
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

                      <div
                        className="
                          flex
                          flex-wrap
                          items-center
                          gap-2
                        "
                      >

                        <TimeBadge
                          label="In"
                          value={
                            item.checkIn ||
                            "—"
                          }
                        />

                        <TimeBadge
                          label="Out"
                          value={
                            item.checkOut ||
                            "—"
                          }
                        />

                        <StatusBadge
                          status={
                            item.status ||
                            "—"
                          }
                        />

                      </div>

                    </div>
                  );
                }
              )}

            </div>
          ) : (
            <div
              className="
                px-5
                py-12
                text-center
              "
            >

              <CalendarDays
                size={30}
                className="
                  mx-auto
                  text-gray-300
                "
              />

              <p
                className="
                  mt-3
                  text-sm
                  font-semibold
                  text-gray-600
                "
              >
                No attendance records
              </p>

              <p
                className="
                  mt-1
                  text-xs
                  text-gray-400
                "
              >
                No attendance has been
                recorded for this date.
              </p>

            </div>
          )}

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
        p-4
        shadow-sm
        sm:p-5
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
            h-9
            w-9
            items-center
            justify-center
            rounded-xl
            bg-[#F0FDF4]
            text-[#16A34A]
            sm:h-10
            sm:w-10
          "
        >
          {icon}
        </div>

        <div>

          <p
            className="
              text-[11px]
              font-medium
              text-gray-400
              sm:text-xs
            "
          >
            {title}
          </p>

          <p
            className="
              mt-1
              text-lg
              font-bold
              text-gray-900
              sm:text-xl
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
   LEGEND
========================================================= */

function Legend({
  className,
  label,
}) {
  return (
    <div
      className="
        flex
        items-center
        gap-1.5
      "
    >
      <span
        className={`
          h-2
          w-2
          rounded-full
          ${className}
        `}
      />

      <span className="text-gray-500">
        {label}
      </span>
    </div>
  );
}

/* =========================================================
   STATUS LINE
========================================================= */

function StatusLine({
  label,
  value,
  className,
}) {
  return (
    <div
      className={`
        flex
        items-center
        justify-between
        rounded
        px-1.5
        py-0.5
        text-[9px]
        font-bold
        sm:text-[10px]
        ${className}
      `}
    >
      <span>{label}</span>
      <span>{value}</span>
    </div>
  );
}

/* =========================================================
   TIME BADGE
========================================================= */

function TimeBadge({
  label,
  value,
}) {
  return (
    <span
      className="
        rounded-lg
        bg-gray-50
        px-2.5
        py-1.5
        text-xs
        text-gray-600
      "
    >
      <span className="font-semibold text-gray-400">
        {label}:
      </span>{" "}
      {value}
    </span>
  );
}

/* =========================================================
   STATUS BADGE
========================================================= */

function StatusBadge({
  status,
}) {
  const value = String(
    status || ""
  ).toLowerCase();

  let className =
    "bg-gray-100 text-gray-600";

  if (value === "present") {
    className =
      "bg-green-50 text-green-700";
  }

  if (value === "absent") {
    className =
      "bg-red-50 text-red-700";
  }

  if (value === "late") {
    className =
      "bg-yellow-50 text-yellow-700";
  }

  if (value === "leave") {
    className =
      "bg-blue-50 text-blue-700";
  }

  if (value === "half day") {
    className =
      "bg-orange-50 text-orange-700";
  }

  return (
    <span
      className={`
        rounded-full
        px-2.5
        py-1.5
        text-xs
        font-bold
        ${className}
      `}
    >
      {status}
    </span>
  );
}

/* =========================================================
   DATE DISPLAY
========================================================= */

function formatDisplayDate(value) {
  if (!value) return "—";

  const date = new Date(
    `${value}T00:00:00`
  );

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return date.toLocaleDateString(
    "en-IN",
    {
      weekday: "long",
      day: "2-digit",
      month: "long",
      year: "numeric",
    }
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