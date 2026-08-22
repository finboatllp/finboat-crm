import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

const EmployeeContext = createContext(null);

const STORAGE_KEY = "finboat_employees";

const initialEmployees = [
  {
    id: "EMP-1001",
    employeeId: "FB-001",
    fullName: "Amit Kumar",
    email: "amit@finboat.com",
    phone: "9876543210",
    role: "Manager",
    department: "Sales",
    designation: "Sales Manager",
    status: "Active",
    joiningDate: "2025-01-10",
    branch: "Delhi",
    salary: "₹45,000",
    reportingTo: "Owner",
    createdAt: new Date().toISOString(),
  },
  {
    id: "EMP-1002",
    employeeId: "FB-002",
    fullName: "Neha Sharma",
    email: "neha@finboat.com",
    phone: "9876543211",
    role: "TL",
    department: "Sales",
    designation: "Team Leader",
    status: "Active",
    joiningDate: "2025-02-15",
    branch: "Delhi",
    salary: "₹32,000",
    reportingTo: "Amit Kumar",
    createdAt: new Date().toISOString(),
  },
  {
    id: "EMP-1003",
    employeeId: "FB-003",
    fullName: "Rahul Verma",
    email: "rahul@finboat.com",
    phone: "9876543212",
    role: "Employee",
    department: "Sales",
    designation: "Sales Executive",
    status: "Active",
    joiningDate: "2025-03-05",
    branch: "Noida",
    salary: "₹22,000",
    reportingTo: "Neha Sharma",
    createdAt: new Date().toISOString(),
  },
];

export function EmployeeProvider({ children }) {
  const [employees, setEmployees] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);

      if (saved) {
        return JSON.parse(saved);
      }

      return initialEmployees;
    } catch (error) {
      console.error(
        "Unable to load employees:",
        error
      );

      return initialEmployees;
    }
  });

  /* =====================================================
     SAVE EMPLOYEES
  ===================================================== */

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(employees)
      );
    } catch (error) {
      console.error(
        "Unable to save employees:",
        error
      );
    }
  }, [employees]);

  /* =====================================================
     ADD EMPLOYEE
  ===================================================== */

  const addEmployee = (employee) => {
    const newEmployee = {
      ...employee,

      id:
        employee.id ||
        `EMP-${Date.now()}`,

      employeeId:
        employee.employeeId ||
        `FB-${Date.now()
          .toString()
          .slice(-5)}`,

      status:
        employee.status ||
        "Active",

      createdAt:
        employee.createdAt ||
        new Date().toISOString(),
    };

    setEmployees((previous) => [
      newEmployee,
      ...previous,
    ]);

    return newEmployee;
  };

  /* =====================================================
     UPDATE EMPLOYEE
  ===================================================== */

  const updateEmployee = (
    id,
    updatedData
  ) => {
    setEmployees((previous) =>
      previous.map((employee) =>
        String(employee.id) === String(id)
          ? {
              ...employee,
              ...updatedData,
            }
          : employee
      )
    );
  };

  /* =====================================================
     DELETE EMPLOYEE
  ===================================================== */

  const deleteEmployee = (id) => {
    setEmployees((previous) =>
      previous.filter(
        (employee) =>
          String(employee.id) !== String(id)
      )
    );
  };

  /* =====================================================
     GET EMPLOYEE BY ID
  ===================================================== */

  const getEmployeeById = (id) => {
    return employees.find(
      (employee) =>
        String(employee.id) === String(id)
    );
  };

  /* =====================================================
     UPDATE EMPLOYEE DOCUMENTS
  ===================================================== */

  const updateEmployeeDocuments = (
    id,
    documents
  ) => {
    updateEmployee(id, {
      documents,
    });
  };

  /* =====================================================
     ACTIVATE EMPLOYEE
  ===================================================== */

  const activateEmployee = (id) => {
    updateEmployee(id, {
      status: "Active",
    });
  };

  /* =====================================================
     DEACTIVATE EMPLOYEE
  ===================================================== */

  const deactivateEmployee = (id) => {
    updateEmployee(id, {
      status: "Inactive",
    });
  };

  /* =====================================================
     BULK DELETE
  ===================================================== */

  const deleteEmployees = (ids) => {
    if (!Array.isArray(ids)) {
      return;
    }

    setEmployees((previous) =>
      previous.filter(
        (employee) =>
          !ids.includes(employee.id)
      )
    );
  };

  /* =====================================================
     IMPORT EMPLOYEES
  ===================================================== */

  const importEmployees = (
    importedEmployees
  ) => {
    if (
      !Array.isArray(importedEmployees) ||
      importedEmployees.length === 0
    ) {
      return;
    }

    setEmployees((previous) => {
      const existingEmails = new Set(
        previous
          .map((employee) =>
            String(
              employee.email || ""
            )
              .trim()
              .toLowerCase()
          )
          .filter(Boolean)
      );

      const existingPhones = new Set(
        previous
          .map((employee) =>
            String(
              employee.phone || ""
            ).replace(/\D/g, "")
          )
          .filter(Boolean)
      );

      const existingEmployeeIds =
        new Set(
          previous
            .map((employee) =>
              String(
                employee.employeeId || ""
              )
                .trim()
                .toLowerCase()
            )
            .filter(Boolean)
        );

      const uniqueEmployees = [];

      importedEmployees.forEach(
        (employee, index) => {
          const email = String(
            employee.email || ""
          )
            .trim()
            .toLowerCase();

          const phone = String(
            employee.phone || ""
          ).replace(/\D/g, "");

          const employeeId =
            String(
              employee.employeeId || ""
            )
              .trim()
              .toLowerCase();

          if (
            email &&
            existingEmails.has(email)
          ) {
            return;
          }

          if (
            phone &&
            existingPhones.has(phone)
          ) {
            return;
          }

          if (
            employeeId &&
            existingEmployeeIds.has(
              employeeId
            )
          ) {
            return;
          }

          const newEmployee = {
            ...employee,

            id:
              employee.id ||
              `EMP-${Date.now()}-${index}`,

            employeeId:
              employee.employeeId ||
              `FB-${Date.now()}-${index}`,

            status:
              employee.status ||
              "Active",

            createdAt:
              employee.createdAt ||
              new Date().toISOString(),
          };

          uniqueEmployees.push(
            newEmployee
          );

          if (email) {
            existingEmails.add(email);
          }

          if (phone) {
            existingPhones.add(phone);
          }

          if (employeeId) {
            existingEmployeeIds.add(
              employeeId
            );
          }
        }
      );

      return [
        ...uniqueEmployees,
        ...previous,
      ];
    });
  };

  /* =====================================================
     EMPLOYEE STATISTICS
  ===================================================== */

  const employeeStats = useMemo(() => {
    const total = employees.length;

    const active = employees.filter(
      (employee) =>
        String(employee.status)
          .toLowerCase() === "active"
    ).length;

    const inactive = employees.filter(
      (employee) =>
        String(employee.status)
          .toLowerCase() === "inactive"
    ).length;

    const managers = employees.filter(
      (employee) =>
        String(employee.role)
          .toLowerCase() === "manager"
    ).length;

    const teamLeaders = employees.filter(
      (employee) =>
        String(employee.role)
          .toLowerCase() === "tl"
    ).length;

    const employeesCount =
      employees.filter(
        (employee) =>
          String(employee.role)
            .toLowerCase() === "employee"
      ).length;

    return {
      total,
      active,
      inactive,
      managers,
      teamLeaders,
      employees: employeesCount,
    };
  }, [employees]);

  /* =====================================================
     CONTEXT VALUE
  ===================================================== */

  const value = useMemo(
    () => ({
      employees,

      addEmployee,
      updateEmployee,
      deleteEmployee,
      deleteEmployees,

      getEmployeeById,

      updateEmployeeDocuments,

      activateEmployee,
      deactivateEmployee,

      importEmployees,

      employeeStats,
    }),
    [employees, employeeStats]
  );

  return (
    <EmployeeContext.Provider
      value={value}
    >
      {children}
    </EmployeeContext.Provider>
  );
}

/* =========================================================
   HOOK
========================================================= */

export function useEmployees() {
  const context =
    useContext(EmployeeContext);

  if (!context) {
    throw new Error(
      "useEmployees must be used inside EmployeeProvider"
    );
  }

  return context;
}