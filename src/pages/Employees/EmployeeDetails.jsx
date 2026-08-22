
import { useMemo } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Edit3,
  Mail,
  Phone,
  User,
  BriefcaseBusiness,
  Building2,
  CalendarDays,
  MapPin,
  ShieldCheck,
  CreditCard,
} from "lucide-react";

import { useEmployees } from "../../context/EmployeeContext";

export default function EmployeeDetails() {
  const navigate = useNavigate();
  const { id } = useParams();

  const { employees } = useEmployees();

  const employee = useMemo(() => {
    return employees.find(
      (item) => String(item.id) === String(id)
    );
  }, [employees, id]);

  /* =========================================================
     EMPLOYEE NOT FOUND
  ========================================================= */

  if (!employee) {
    return (
      <div className="w-full min-w-0">
        <button
          type="button"
          onClick={() => navigate("/employees")}
          className="
            mb-5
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
          Back to Employees
        </button>

        <div
          className="
            flex
            min-h-[350px]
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
              bg-gray-100
              text-gray-400
            "
          >
            <User size={24} />
          </div>

          <h2 className="mt-4 text-lg font-bold text-gray-800">
            Employee Not Found
          </h2>

          <p className="mt-1 text-sm text-gray-400">
            The employee you are looking for does not exist.
          </p>

          <button
            type="button"
            onClick={() => navigate("/employees")}
            className="
              mt-5
              h-10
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
            Back to Employees
          </button>
        </div>
      </div>
    );
  }

  /* =========================================================
     DATA
  ========================================================= */

  const fullName =
    employee.fullName ||
    employee.name ||
    "Unnamed Employee";

  const employeeId =
    employee.employeeId ||
    employee.empId ||
    employee.id ||
    "—";

  const status = employee.status || "Active";

  const designation =
    employee.designation ||
    employee.position ||
    employee.jobTitle ||
    "—";

  const department =
    employee.department || "—";

  const role =
    employee.role || "—";

  const email =
    employee.email || "—";

  const phone =
    employee.phone || "—";

  const joiningDate =
    employee.joiningDate ||
    employee.dateOfJoining ||
    "—";

  const manager =
    employee.reportingManager ||
    employee.manager ||
    "—";

  /* =========================================================
     INITIALS
  ========================================================= */

  const getInitials = (name) => {
    const words = String(name)
      .trim()
      .split(/\s+/)
      .filter(Boolean);

    if (words.length === 0) {
      return "EM";
    }

    if (words.length === 1) {
      return words[0]
        .substring(0, 2)
        .toUpperCase();
    }

    return (
      words[0][0] +
      words[words.length - 1][0]
    ).toUpperCase();
  };

  /* =========================================================
     STATUS CLASS
  ========================================================= */

  const getStatusClass = (value) => {
    switch (
      String(value).toLowerCase()
    ) {
      case "active":
        return "bg-green-50 text-green-700";

      case "inactive":
        return "bg-gray-100 text-gray-600";

      case "on leave":
        return "bg-yellow-50 text-yellow-700";

      case "suspended":
        return "bg-red-50 text-red-700";

      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  return (
    <div className="w-full min-w-0">

      {/* =====================================================
          HEADER
      ===================================================== */}

      <div className="mb-5">
        <button
          type="button"
          onClick={() => navigate("/employees")}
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
          Back to Employees
        </button>

        <div
          className="
            flex
            flex-col
            gap-4
            sm:flex-row
            sm:items-end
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
              Employee Details
            </h1>

            <p
              className="
                mt-1
                text-xs
                text-gray-500
                sm:text-sm
              "
            >
              View complete employee information.
            </p>
          </div>

          <Link
            to={`/employees/${employee.id}/edit`}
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
            <Edit3 size={17} />
            Edit Employee
          </Link>
        </div>
      </div>

      {/* =====================================================
          PROFILE HEADER
      ===================================================== */}

      <div
        className="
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
            bg-gray-50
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
            "
          >
            {/* AVATAR */}

            <div
              className="
                flex
                h-16
                w-16
                shrink-0
                items-center
                justify-center
                rounded-2xl
                bg-[#DCFCE7]
                text-lg
                font-bold
                text-[#15803D]
              "
            >
              {getInitials(fullName)}
            </div>

            {/* NAME */}

            <div className="min-w-0 flex-1">
              <div
                className="
                  flex
                  flex-wrap
                  items-center
                  gap-2
                "
              >
                <h2
                  className="
                    text-xl
                    font-bold
                    text-gray-900
                  "
                >
                  {fullName}
                </h2>

                <span
                  className={`
                    inline-flex
                    rounded-full
                    px-2.5
                    py-1
                    text-[11px]
                    font-bold
                    ${getStatusClass(status)}
                  `}
                >
                  {status}
                </span>
              </div>

              <p
                className="
                  mt-1
                  text-sm
                  text-gray-400
                "
              >
                Employee ID: {employeeId}
              </p>
            </div>
          </div>
        </div>

        {/* =================================================
            QUICK CONTACT
        ================================================= */}

        <div
          className="
            grid
            grid-cols-1
            gap-3
            border-b
            border-gray-100
            p-5
            sm:grid-cols-2
            sm:p-6
            xl:grid-cols-3
          "
        >
          <QuickContact
            icon={<Mail size={17} />}
            label="Email"
            value={email}
          />

          <QuickContact
            icon={<Phone size={17} />}
            label="Phone"
            value={phone}
          />

          <QuickContact
            icon={<BriefcaseBusiness size={17} />}
            label="Designation"
            value={designation}
          />
        </div>

        {/* =================================================
            PERSONAL INFORMATION
        ================================================= */}

        <div className="p-5 sm:p-6">
          <SectionTitle
            icon={<User size={17} />}
            title="Personal Information"
          />

          <div
            className="
              mt-4
              grid
              grid-cols-1
              gap-4
              sm:grid-cols-2
              xl:grid-cols-3
            "
          >
            <InfoItem
              icon={<User size={16} />}
              label="Full Name"
              value={fullName}
            />

            <InfoItem
              icon={<Mail size={16} />}
              label="Email"
              value={employee.email}
            />

            <InfoItem
              icon={<Phone size={16} />}
              label="Phone"
              value={employee.phone}
            />

            <InfoItem
              icon={<CalendarDays size={16} />}
              label="Date of Birth"
              value={employee.dateOfBirth}
            />

            <InfoItem
              icon={<User size={16} />}
              label="Gender"
              value={employee.gender}
            />

            <InfoItem
              icon={<MapPin size={16} />}
              label="Address"
              value={employee.address}
            />
          </div>
        </div>

        {/* =================================================
            EMPLOYMENT INFORMATION
        ================================================= */}

        <div
          className="
            border-t
            border-gray-100
            p-5
            sm:p-6
          "
        >
          <SectionTitle
            icon={<BriefcaseBusiness size={17} />}
            title="Employment Information"
          />

          <div
            className="
              mt-4
              grid
              grid-cols-1
              gap-4
              sm:grid-cols-2
              xl:grid-cols-3
            "
          >
            <InfoItem
              icon={<CreditCard size={16} />}
              label="Employee ID"
              value={employeeId}
            />

            <InfoItem
              icon={<BriefcaseBusiness size={16} />}
              label="Designation"
              value={designation}
            />

            <InfoItem
              icon={<Building2 size={16} />}
              label="Department"
              value={department}
            />

            <InfoItem
              icon={<ShieldCheck size={16} />}
              label="Role"
              value={role}
            />

            <InfoItem
              icon={<User size={16} />}
              label="Reporting Manager"
              value={manager}
            />

            <InfoItem
              icon={<CalendarDays size={16} />}
              label="Joining Date"
              value={joiningDate}
            />

            <InfoItem
              icon={<BriefcaseBusiness size={16} />}
              label="Employment Type"
              value={
                employee.employmentType ||
                employee.employeeType
              }
            />

            <InfoItem
              icon={<ShieldCheck size={16} />}
              label="Status"
              value={status}
            />
          </div>
        </div>

        {/* =================================================
            WORK INFORMATION
        ================================================= */}

        <div
          className="
            border-t
            border-gray-100
            p-5
            sm:p-6
          "
        >
          <SectionTitle
            icon={<Building2 size={17} />}
            title="Work Information"
          />

          <div
            className="
              mt-4
              grid
              grid-cols-1
              gap-4
              sm:grid-cols-2
              xl:grid-cols-3
            "
          >
            <InfoItem
              icon={<Building2 size={16} />}
              label="Branch"
              value={employee.branch}
            />

            <InfoItem
              icon={<Building2 size={16} />}
              label="Office Location"
              value={employee.officeLocation}
            />

            <InfoItem
              icon={<MapPin size={16} />}
              label="City"
              value={employee.city}
            />

            <InfoItem
              icon={<MapPin size={16} />}
              label="State"
              value={employee.state}
            />

            <InfoItem
              icon={<MapPin size={16} />}
              label="Pincode"
              value={employee.pincode}
            />
          </div>
        </div>

        {/* =================================================
            BANK INFORMATION
        ================================================= */}

        {(employee.bankName ||
          employee.accountNumber ||
          employee.ifscCode) && (
          <div
            className="
              border-t
              border-gray-100
              p-5
              sm:p-6
            "
          >
            <SectionTitle
              icon={<CreditCard size={17} />}
              title="Bank Information"
            />

            <div
              className="
                mt-4
                grid
                grid-cols-1
                gap-4
                sm:grid-cols-2
                xl:grid-cols-3
              "
            >
              <InfoItem
                icon={<Building2 size={16} />}
                label="Bank Name"
                value={employee.bankName}
              />

              <InfoItem
                icon={<CreditCard size={16} />}
                label="Account Number"
                value={employee.accountNumber}
              />

              <InfoItem
                icon={<CreditCard size={16} />}
                label="IFSC Code"
                value={employee.ifscCode}
              />
            </div>
          </div>
        )}

        {/* =================================================
            FOOTER ACTIONS
        ================================================= */}

        <div
          className="
            flex
            flex-col-reverse
            gap-2
            border-t
            border-gray-100
            bg-gray-50
            p-5
            sm:flex-row
            sm:justify-end
            sm:p-6
          "
        >
          <button
            type="button"
            onClick={() => navigate("/employees")}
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
              transition
              hover:bg-gray-100
            "
          >
            Back
          </button>

          <Link
            to={`/employees/${employee.id}/edit`}
            className="
              inline-flex
              h-10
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
            "
          >
            <Edit3 size={16} />
            Edit Employee
          </Link>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   SECTION TITLE
========================================================= */

function SectionTitle({
  icon,
  title,
}) {
  return (
    <div className="flex items-center gap-2">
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
        {icon}
      </div>

      <h3
        className="
          text-sm
          font-bold
          text-gray-800
        "
      >
        {title}
      </h3>
    </div>
  );
}

/* =========================================================
   QUICK CONTACT
========================================================= */

function QuickContact({
  icon,
  label,
  value,
}) {
  return (
    <div
      className="
        flex
        min-w-0
        items-center
        gap-3
        rounded-xl
        border
        border-gray-100
        bg-gray-50
        p-3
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
          bg-white
          text-[#16A34A]
        "
      >
        {icon}
      </div>

      <div className="min-w-0">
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
            mt-0.5
            truncate
            text-sm
            font-semibold
            text-gray-700
          "
        >
          {value || "—"}
        </p>
      </div>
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
        p-4
      "
    >
      <div className="flex items-center gap-2">
        <span className="text-gray-400">
          {icon}
        </span>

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
      </div>

      <p
        className="
          mt-2
          break-words
          text-sm
          font-semibold
          text-gray-700
        "
      >
        {value || "—"}
      </p>
    </div>
  );
}

