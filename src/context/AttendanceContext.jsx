import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { useEmployees } from "./EmployeeContext";

const AttendanceContext = createContext(null);

const STORAGE_KEY = "finboat_attendance";

const initialAttendance = [
  {
    id: "ATT-1001",
    employeeId: "EMP-1001",
    employeeName: "Rahul Sharma",
    date: new Date().toISOString().split("T")[0],
    status: "Present",
    checkIn: "09:15 AM",
    checkOut: "06:10 PM",
    workingHours: "8h 55m",
    remarks: "",
  },
  {
    id: "ATT-1002",
    employeeId: "EMP-1002",
    employeeName: "Priya Verma",
    date: new Date().toISOString().split("T")[0],
    status: "Present",
    checkIn: "09:05 AM",
    checkOut: "06:00 PM",
    workingHours: "8h 55m",
    remarks: "",
  },
  {
    id: "ATT-1003",
    employeeId: "EMP-1003",
    employeeName: "Amit Kumar",
    date: new Date().toISOString().split("T")[0],
    status: "Absent",
    checkIn: "",
    checkOut: "",
    workingHours: "0h 0m",
    remarks: "Not reported",
  },
];

/* =========================================================
   PROVIDER
========================================================= */

export function AttendanceProvider({ children }) {
  const { employees = [] } = useEmployees();

  const [attendance, setAttendance] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);

      if (saved) {
        return JSON.parse(saved);
      }

      return initialAttendance;
    } catch (error) {
      console.error(
        "Unable to load attendance:",
        error
      );

      return initialAttendance;
    }
  });

  /* =======================================================
     SAVE TO LOCAL STORAGE
  ======================================================= */

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(attendance)
      );
    } catch (error) {
      console.error(
        "Unable to save attendance:",
        error
      );
    }
  }, [attendance]);

  /* =======================================================
     ADD ATTENDANCE
  ======================================================= */

  const addAttendance = (data) => {
    const newAttendance = {
      ...data,
      id:
        data.id ||
        `ATT-${Date.now()}`,
      status: data.status || "Present",
      checkIn: data.checkIn || "",
      checkOut: data.checkOut || "",
      workingHours:
        data.workingHours || "0h 0m",
      remarks: data.remarks || "",
      createdAt:
        data.createdAt ||
        new Date().toISOString(),
    };

    setAttendance((previous) => [
      newAttendance,
      ...previous,
    ]);

    return newAttendance;
  };

  /* =======================================================
     MARK ATTENDANCE
  ======================================================= */

  const markAttendance = ({
    employeeId,
    employeeName,
    date,
    status = "Present",
    checkIn = "",
    checkOut = "",
    remarks = "",
  }) => {
    const existingRecord = attendance.find(
      (item) =>
        String(item.employeeId) === String(employeeId) &&
        String(item.date).slice(0, 10) === String(date).slice(0, 10)
    );

    if (existingRecord) {
      const updatedRecord = {
        ...existingRecord,
        employeeName:
          employeeName ||
          existingRecord.employeeName,
        status,
        checkIn,
        checkOut,
        workingHours: calculateWorkingHours(
          checkIn,
          checkOut
        ),
        remarks,
      };

      setAttendance((previous) =>
        previous.map((item) =>
          item.id === existingRecord.id
            ? updatedRecord
            : item
        )
      );

      return updatedRecord;
    }

    return addAttendance({
      employeeId,
      employeeName,
      date,
      status,
      checkIn,
      checkOut,
      workingHours:
        calculateWorkingHours(
          checkIn,
          checkOut
        ),
      remarks,
    });
  };

  /* =======================================================
     UPDATE ATTENDANCE
  ======================================================= */

  const updateAttendance = (
    id,
    updatedData
  ) => {
    setAttendance((previous) =>
      previous.map((item) => {
        if (item.id !== id) {
          return item;
        }

        const updated = {
          ...item,
          ...updatedData,
        };

        updated.workingHours = calculateWorkingHours(
          updated.checkIn,
          updated.checkOut
        );

        return updated;
      })
    );
  };

  /* =======================================================
     DELETE ATTENDANCE
  ======================================================= */

  const deleteAttendance = (id) => {
    setAttendance((previous) =>
      previous.filter(
        (item) => item.id !== id
      )
    );
  };

  /* =======================================================
     DELETE MULTIPLE
  ======================================================= */

  const deleteMultipleAttendance = (
    ids
  ) => {
    if (!Array.isArray(ids)) {
      return;
    }

    setAttendance((previous) =>
      previous.filter(
        (item) => !ids.includes(item.id)
      )
    );
  };

  /* =======================================================
     GET BY ID
  ======================================================= */

  const getAttendanceById = (id) => {
    return attendance.find(
      (item) => String(item.id) === String(id)
    );
  };

  /* =======================================================
     GET BY EMPLOYEE
  ======================================================= */

  const getEmployeeAttendance = (
    employeeId
  ) => {
    return attendance.filter(
      (item) =>
        String(item.employeeId) === String(employeeId)
    );
  };

  /* =======================================================
     GET BY DATE
  ======================================================= */

  const getAttendanceByDate = (date) => {
    return attendance.filter(
      (item) => String(item.date).slice(0, 10) === String(date).slice(0, 10)
    );
  };

  /* =======================================================
     CHECK EMPLOYEE ATTENDANCE
  ======================================================= */

  const getEmployeeAttendanceByDate = (
    employeeId,
    date
  ) => {
    return attendance.find(
      (item) =>
        String(item.employeeId) === String(employeeId) &&
        String(item.date).slice(0, 10) === String(date).slice(0, 10)
    );
  };

  /* =======================================================
     CALCULATE SUMMARY
  ======================================================= */

  const getAttendanceSummary = (
    records = attendance
  ) => {
    const total = records.length;

    const present = records.filter(
      (item) =>
        String(item.status).toLowerCase() ===
        "present"
    ).length;

    const absent = records.filter(
      (item) =>
        String(item.status).toLowerCase() ===
        "absent"
    ).length;

    const late = records.filter(
      (item) =>
        String(item.status).toLowerCase() ===
        "late"
    ).length;

    const halfDay = records.filter(
      (item) =>
        String(item.status).toLowerCase() ===
        "half day"
    ).length;

    const leave = records.filter(
      (item) =>
        String(item.status).toLowerCase() ===
        "leave"
    ).length;

    return {
      total,
      present,
      absent,
      late,
      halfDay,
      leave,
    };
  };

  /* =======================================================
     CLEAR ALL ATTENDANCE
  ======================================================= */

  const clearAttendance = () => {
    setAttendance([]);
  };

  /* =======================================================
     RESET DEMO DATA
  ======================================================= */

  const resetAttendance = () => {
    setAttendance(initialAttendance);
  };

  /* =======================================================
     CONTEXT VALUE
  ======================================================= */

  const value = useMemo(
    () => ({
      attendance,
      employees,

      addAttendance,
      markAttendance,
      updateAttendance,
      deleteAttendance,
      deleteMultipleAttendance,

      getAttendanceById,
      getEmployeeAttendance,
      getAttendanceByDate,
      getEmployeeAttendanceByDate,

      getAttendanceSummary,

      clearAttendance,
      resetAttendance,
    }),
    [attendance, employees]
  );

  return (
    <AttendanceContext.Provider
      value={value}
    >
      {children}
    </AttendanceContext.Provider>
  );
}

/* =========================================================
   HOOK
========================================================= */

export function useAttendance() {
  const context =
    useContext(AttendanceContext);

  if (!context) {
    throw new Error(
      "useAttendance must be used inside AttendanceProvider"
    );
  }

  return context;
}

/* =========================================================
   WORKING HOURS CALCULATOR
========================================================= */

function calculateWorkingHours(
  checkIn,
  checkOut
) {
  if (!checkIn || !checkOut) {
    return "0h 0m";
  }

  const start = parseTime(checkIn);
  const end = parseTime(checkOut);

  if (!start || !end) {
    return "0h 0m";
  }

  let difference = end - start;

  // Handles overnight shifts.
  if (difference < 0) {
    difference += 24 * 60;
  }

  const hours = Math.floor(
    difference / 60
  );

  const minutes = difference % 60;

  return `${hours}h ${minutes}m`;
}

/* =========================================================
   PARSE TIME
========================================================= */

function parseTime(time) {
  if (!time) {
    return null;
  }

  const value = String(time)
    .trim()
    .toUpperCase();

  const match = value.match(
    /^(\d{1,2}):(\d{2})\s*(AM|PM)?$/
  );

  if (!match) {
    return null;
  }

  let hours = Number(match[1]);
  const minutes = Number(match[2]);
  const meridiem = match[3];

  if (
    minutes < 0 ||
    minutes > 59
  ) {
    return null;
  }

  if (meridiem === "AM") {
    if (hours === 12) {
      hours = 0;
    }
  }

  if (meridiem === "PM") {
    if (hours !== 12) {
      hours += 12;
    }
  }

  if (hours < 0 || hours > 23) {
    return null;
  }

  return hours * 60 + minutes;
}