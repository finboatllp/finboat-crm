import { useEffect, useMemo, useState } from "react";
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

import { useEmployees } from "../../context/EmployeeContext";

export default function EmployeeList() {
  const navigate = useNavigate();

  const {
    employees,
    deleteEmployee,
    deleteEmployees,
  } = useEmployees();

  /* =====================================================
     STATES
  ===================================================== */

  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("");
  const [departmentFilter, setDepartmentFilter] =
    useState("");
  const [statusFilter, setStatusFilter] =
    useState("");

  const [selectedEmployees, setSelectedEmployees] =
    useState([]);

  const [deleteId, setDeleteId] = useState(null);

  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  /* =====================================================
     FILTER OPTIONS
  ===================================================== */

  const roleOptions = useMemo(() => {
    return [
      ...new Set(
        employees
          .map((employee) => employee.role)
          .filter(Boolean)
      ),
    ];
  }, [employees]);

  const departmentOptions = useMemo(() => {
    return [
      ...new Set(
        employees
          .map((employee) => employee.department)
          .filter(Boolean)
      ),
    ];
  }, [employees]);

  const statusOptions = useMemo(() => {
    return [
      ...new Set(
        employees
          .map((employee) => employee.status)
          .filter(Boolean)
      ),
    ];
  }, [employees]);

  /* =====================================================
     FILTER EMPLOYEES
  ===================================================== */

  const filteredEmployees = useMemo(() => {
    const query = search.trim().toLowerCase();

    return employees.filter((employee) => {
      const matchesSearch =
        !query ||
        String(employee.fullName || "")
          .toLowerCase()
          .includes(query) ||
        String(employee.employeeId || "")
          .toLowerCase()
          .includes(query) ||
        String(employee.email || "")
          .toLowerCase()
          .includes(query) ||
        String(employee.phone || "")
          .toLowerCase()
          .includes(query) ||
        String(employee.designation || "")
          .toLowerCase()
          .includes(query);

      const matchesRole =
        !roleFilter ||
        employee.role === roleFilter;

      const matchesDepartment =
        !departmentFilter ||
        employee.department === departmentFilter;

      const matchesStatus =
        !statusFilter ||
        employee.status === statusFilter;

      return (
        matchesSearch &&
        matchesRole &&
        matchesDepartment &&
        matchesStatus
      );
    });
  }, [
    employees,
    search,
    roleFilter,
    departmentFilter,
    statusFilter,
  ]);

  /* =====================================================
     PAGINATION
  ===================================================== */

  const totalPages = Math.max(
    1,
    Math.ceil(
      filteredEmployees.length / pageSize
    )
  );

  const safeCurrentPage = Math.min(
    currentPage,
    totalPages
  );

  const startIndex =
    (safeCurrentPage - 1) * pageSize;

  const paginatedEmployees =
    filteredEmployees.slice(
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
     RESET SELECTION
  ===================================================== */

  useEffect(() => {
    setSelectedEmployees((previous) =>
      previous.filter((id) =>
        paginatedEmployees.some(
          (employee) =>
            employee.id === id
        )
      )
    );
  }, [
    currentPage,
    pageSize,
    search,
    roleFilter,
    departmentFilter,
    statusFilter,
  ]);

  /* =====================================================
     SEARCH
  ===================================================== */

  const handleSearchChange = (value) => {
    setSearch(value);
    setCurrentPage(1);
    setSelectedEmployees([]);
  };

  /* =====================================================
     FILTER HANDLERS
  ===================================================== */

  const handleRoleChange = (value) => {
    setRoleFilter(value);
    setCurrentPage(1);
    setSelectedEmployees([]);
  };

  const handleDepartmentChange = (value) => {
    setDepartmentFilter(value);
    setCurrentPage(1);
    setSelectedEmployees([]);
  };

  const handleStatusChange = (value) => {
    setStatusFilter(value);
    setCurrentPage(1);
    setSelectedEmployees([]);
  };

  /* =====================================================
     PAGE SIZE
  ===================================================== */

  const handlePageSizeChange = (value) => {
    setPageSize(Number(value));
    setCurrentPage(1);
    setSelectedEmployees([]);
  };

  /* =====================================================
     SELECT ALL
  ===================================================== */

  const isAllSelected =
    paginatedEmployees.length > 0 &&
    paginatedEmployees.every((employee) =>
      selectedEmployees.includes(employee.id)
    );

  const isSomeSelected =
    selectedEmployees.length > 0 &&
    !isAllSelected;

  const handleSelectAll = (checked) => {
    if (checked) {
      setSelectedEmployees((previous) => {
        const currentIds =
          paginatedEmployees.map(
            (employee) => employee.id
          );

        return [
          ...new Set([
            ...previous,
            ...currentIds,
          ]),
        ];
      });
    } else {
      setSelectedEmployees((previous) =>
        previous.filter(
          (id) =>
            !paginatedEmployees.some(
              (employee) =>
                employee.id === id
            )
        )
      );
    }
  };

  /* =====================================================
     SELECT SINGLE
  ===================================================== */

  const handleSelectEmployee = (id) => {
    setSelectedEmployees((previous) => {
      if (previous.includes(id)) {
        return previous.filter(
          (employeeId) =>
            employeeId !== id
        );
      }

      return [
        ...previous,
        id,
      ];
    });
  };

  /* =====================================================
     CLEAR SELECTION
  ===================================================== */

  const clearSelection = () => {
    setSelectedEmployees([]);
  };

  /* =====================================================
     BULK DELETE
  ===================================================== */

  const handleBulkDelete = () => {
    if (selectedEmployees.length === 0) {
      return;
    }

    deleteEmployees(selectedEmployees);
    setSelectedEmployees([]);
  };

  /* =====================================================
     FILTERS
  ===================================================== */

  const hasFilters = Boolean(
    search ||
      roleFilter ||
      departmentFilter ||
      statusFilter
  );

  const clearFilters = () => {
    setSearch("");
    setRoleFilter("");
    setDepartmentFilter("");
    setStatusFilter("");
    setCurrentPage(1);
    setSelectedEmployees([]);
  };

  /* =====================================================
     DELETE
  ===================================================== */

  const confirmDelete = () => {
    if (!deleteId) {
      return;
    }

    deleteEmployee(deleteId);

    setDeleteId(null);

    setSelectedEmployees((previous) =>
      previous.filter(
        (id) => id !== deleteId
      )
    );
  };

  /* =====================================================
     STATUS CLASS
  ===================================================== */

  const getStatusClass = (status) => {
    switch (
      String(status || "").toLowerCase()
    ) {
      case "active":
        return "bg-green-50 text-green-700";

      case "inactive":
        return "bg-red-50 text-red-700";

      case "on leave":
        return "bg-yellow-50 text-yellow-700";

      case "suspended":
        return "bg-orange-50 text-orange-700";

      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  /* =====================================================
     ROLE CLASS
  ===================================================== */

  const getRoleClass = (role) => {
    switch (
      String(role || "").toLowerCase()
    ) {
      case "owner":
        return "bg-purple-50 text-purple-700";

      case "admin":
        return "bg-blue-50 text-blue-700";

      case "hr":
        return "bg-pink-50 text-pink-700";

      case "manager":
        return "bg-indigo-50 text-indigo-700";

      case "tl":
        return "bg-yellow-50 text-yellow-700";

      case "employee":
        return "bg-gray-100 text-gray-700";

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
              Employees
            </h1>

            <p
              className="
                mt-1
                text-xs
                text-gray-500
                sm:text-sm
              "
            >
              Manage employees, roles and
              organizational details.
            </p>
          </div>

          <button
            type="button"
            onClick={() =>
              navigate("/employees/add")
            }
            className="
              inline-flex
              h-10
              w-full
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
              sm:w-auto
            "
          >
            <Plus size={17} />
            Add Employee
          </button>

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
              placeholder="Search employees..."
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

          {/* ROLE */}

          <select
            value={roleFilter}
            onChange={(e) =>
              handleRoleChange(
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
              All Roles
            </option>

            {roleOptions.map((role) => (
              <option
                key={role}
                value={role}
              >
                {role}
              </option>
            ))}
          </select>

          {/* DEPARTMENT */}

          <select
            value={departmentFilter}
            onChange={(e) =>
              handleDepartmentChange(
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
              All Departments
            </option>

            {departmentOptions.map(
              (department) => (
                <option
                  key={department}
                  value={department}
                >
                  {department}
                </option>
              )
            )}
          </select>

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

        </div>

        {/* ACTIVE FILTER */}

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

      {selectedEmployees.length > 0 && (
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
                {selectedEmployees.length} Employee
                {selectedEmployees.length > 1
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
                employees
              </p>
            </div>
          </div>

          <div
            className="
              flex
              flex-wrap
              gap-2
            "
          >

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
                hover:bg-gray-50
              "
            >
              <X size={14} />
              Clear
            </button>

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
            {filteredEmployees.length} Employees
          </p>
        </div>

        <div
          className="
            flex
            items-center
            gap-3
          "
        >

          {filteredEmployees.length > 0 && (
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
                filteredEmployees.length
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

        {paginatedEmployees.length > 0 ? (
          <div className="overflow-x-auto">

            <table
              className="
                w-full
                min-w-[1050px]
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

                  <TableHeader>
                    Employee
                  </TableHeader>

                  <TableHeader>
                    Contact
                  </TableHeader>

                  <TableHeader>
                    Role
                  </TableHeader>

                  <TableHeader>
                    Department
                  </TableHeader>

                  <TableHeader>
                    Status
                  </TableHeader>

                  <TableHeader align="right">
                    Actions
                  </TableHeader>

                </tr>
              </thead>

              <tbody>

                {paginatedEmployees.map(
                  (employee) => (
                    <tr
                      key={employee.id}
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
                          checked={selectedEmployees.includes(
                            employee.id
                          )}
                          onChange={() =>
                            handleSelectEmployee(
                              employee.id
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

                      {/* EMPLOYEE */}

                      <td className="px-5 py-4">

                        <div
                          className="
                            flex
                            items-center
                            gap-3
                          "
                        >

                          <Avatar
                            name={
                              employee.fullName
                            }
                          />

                          <div className="min-w-0">

                            <p
                              className="
                                truncate
                                text-sm
                                font-bold
                                text-gray-800
                              "
                            >
                              {employee.fullName ||
                                "—"}
                            </p>

                            <p
                              className="
                                mt-0.5
                                text-xs
                                text-gray-400
                              "
                            >
                              {employee.employeeId ||
                                employee.id}
                            </p>

                          </div>

                        </div>

                      </td>

                      {/* CONTACT */}

                      <td className="px-5 py-4">

                        <div className="space-y-1">

                          <p
                            className="
                              text-xs
                              text-gray-600
                            "
                          >
                            {employee.phone ||
                              "—"}
                          </p>

                          <p
                            className="
                              max-w-[190px]
                              truncate
                              text-xs
                              text-gray-400
                            "
                          >
                            {employee.email ||
                              "—"}
                          </p>

                        </div>

                      </td>

                      {/* ROLE */}

                      <td className="px-5 py-4">

                        <span
                          className={`
                            inline-flex
                            rounded-full
                            px-2.5
                            py-1
                            text-[11px]
                            font-bold
                            ${getRoleClass(
                              employee.role
                            )}
                          `}
                        >
                          {employee.role ||
                            "—"}
                        </span>

                        <p
                          className="
                            mt-1
                            text-xs
                            text-gray-400
                          "
                        >
                          {employee.designation ||
                            "—"}
                        </p>

                      </td>

                      {/* DEPARTMENT */}

                      <td className="px-5 py-4">

                        <p
                          className="
                            text-xs
                            font-semibold
                            text-gray-700
                          "
                        >
                          {employee.department ||
                            "—"}
                        </p>

                        <p
                          className="
                            mt-1
                            text-xs
                            text-gray-400
                          "
                        >
                          {employee.branch ||
                            "—"}
                        </p>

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
                              employee.status
                            )}
                          `}
                        >
                          {employee.status ||
                            "Active"}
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

                          <ActionButton
                            title="View"
                            onClick={() =>
                              navigate(
                                `/employees/${employee.id}`
                              )
                            }
                          >
                            <Eye size={16} />
                          </ActionButton>

                          <ActionButton
                            title="Edit"
                            onClick={() =>
                              navigate(
                                `/employees/${employee.id}/edit`
                              )
                            }
                          >
                            <Edit3 size={16} />
                          </ActionButton>

                          <ActionButton
                            title="Delete"
                            danger
                            onClick={() =>
                              setDeleteId(
                                employee.id
                              )
                            }
                          >
                            <Trash2 size={16} />
                          </ActionButton>

                        </div>

                      </td>

                    </tr>
                  )
                )}

              </tbody>
            </table>
          </div>
        ) : (
          <EmptyState
            hasFilters={hasFilters}
            onClear={clearFilters}
            onAdd={() =>
              navigate("/employees/add")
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

        {paginatedEmployees.length > 0 ? (
          paginatedEmployees.map(
            (employee) => (
              <MobileEmployeeCard
                key={employee.id}
                employee={employee}
                selected={selectedEmployees.includes(
                  employee.id
                )}
                statusClass={getStatusClass(
                  employee.status
                )}
                roleClass={getRoleClass(
                  employee.role
                )}
                onSelect={() =>
                  handleSelectEmployee(
                    employee.id
                  )
                }
                onView={() =>
                  navigate(
                    `/employees/${employee.id}`
                  )
                }
                onEdit={() =>
                  navigate(
                    `/employees/${employee.id}/edit`
                  )
                }
                onDelete={() =>
                  setDeleteId(
                    employee.id
                  )
                }
              />
            )
          )
        ) : (
          <EmptyState
            hasFilters={hasFilters}
            onClear={clearFilters}
            onAdd={() =>
              navigate("/employees/add")
            }
          />
        )}

      </div>

      {/* =================================================
          MOBILE SELECT ALL
      ================================================= */}

      {paginatedEmployees.length > 0 && (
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

          {selectedEmployees.length > 0 && (
            <span
              className="
                text-xs
                font-semibold
                text-[#16A34A]
              "
            >
              {selectedEmployees.length} selected
            </span>
          )}

        </div>
      )}

      {/* =================================================
          PAGINATION
      ================================================= */}

      {filteredEmployees.length > 0 && (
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

            <button
              type="button"
              disabled={
                safeCurrentPage === 1
              }
              onClick={() =>
                setCurrentPage((page) =>
                  Math.max(1, page - 1)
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
                hover:border-[#16A34A]
                hover:text-[#16A34A]
                disabled:cursor-not-allowed
                disabled:opacity-40
              "
            >
              <ChevronLeft size={16} />
            </button>

            <button
              type="button"
              disabled={
                safeCurrentPage ===
                totalPages
              }
              onClick={() =>
                setCurrentPage((page) =>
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
          onConfirm={confirmDelete}
        />
      )}

    </div>
  );
}

/* =========================================================
   TABLE HEADER
========================================================= */

function TableHeader({
  children,
  align = "left",
}) {
  return (
    <th
      className={`
        px-5
        py-3
        text-${align}
        text-[11px]
        font-bold
        uppercase
        tracking-wide
        text-gray-400
      `}
    >
      {children}
    </th>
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
   MOBILE CARD
========================================================= */

function MobileEmployeeCard({
  employee,
  selected,
  statusClass,
  roleClass,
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

        <Avatar
          name={employee.fullName}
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
              items-start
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
                {employee.fullName ||
                  "—"}
              </h3>

              <p
                className="
                  mt-0.5
                  text-xs
                  text-gray-400
                "
              >
                {employee.employeeId ||
                  employee.id}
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
              {employee.status ||
                "Active"}
            </span>

          </div>

          {/* ROLE */}

          <div
            className="
              mt-4
              flex
              flex-wrap
              gap-2
            "
          >

            <span
              className={`
                rounded-full
                px-2.5
                py-1
                text-[10px]
                font-bold
                ${roleClass}
              `}
            >
              {employee.role || "—"}
            </span>

            <span
              className="
                rounded-full
                bg-gray-100
                px-2.5
                py-1
                text-[10px]
                font-semibold
                text-gray-600
              "
            >
              {employee.department ||
                "—"}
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
                className="text-gray-400"
              />

              <span>
                {employee.phone || "—"}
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
                className="text-gray-400"
              />

              <span className="truncate">
                {employee.email || "—"}
              </span>
            </div>

          </div>

          {/* DETAILS */}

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
                Designation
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
                {employee.designation ||
                  "—"}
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
                Branch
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
                {employee.branch || "—"}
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
                hover:border-[#16A34A]
                hover:text-[#16A34A]
              "
            >
              <Eye size={14} />
              View
            </button>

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
                hover:border-[#16A34A]
                hover:text-[#16A34A]
              "
            >
              <Edit3 size={14} />
              Edit
            </button>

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
        No employees found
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
          : "Start by adding your first employee."}
      </p>

      <div className="mt-4">

        {hasFilters ? (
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
              hover:bg-gray-50
            "
          >
            Clear Filters
          </button>
        ) : (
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
              hover:bg-[#15803D]
            "
          >
            <Plus size={14} />
            Add Employee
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

        <h2
          className="
            mt-4
            text-lg
            font-bold
            text-gray-900
          "
        >
          Delete Employee?
        </h2>

        <p
          className="
            mt-2
            text-sm
            leading-6
            text-gray-500
          "
        >
          This employee will be removed from
          the current employee list. This
          action cannot be undone.
        </p>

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
              hover:bg-red-600
            "
          >
            Delete Employee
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
  if (!name) {
    return "EM";
  }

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