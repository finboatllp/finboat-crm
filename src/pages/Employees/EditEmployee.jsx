import { useEffect, useState } from "react";
import {
  ArrowLeft,
  Save,
  User,
  Phone,
  Mail,
  Briefcase,
  Calendar,
  Building2,
  ShieldCheck,
  MapPin,
} from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";

import { useEmployees } from "../../context/EmployeeContext";

export default function EditEmployee() {
  const navigate = useNavigate();
  const { id } = useParams();

  const { employees, updateEmployee } = useEmployees();

  const employee = employees.find(
    (item) => String(item.id) === String(id)
  );

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    alternatePhone: "",
    employeeCode: "",
    role: "",
    designation: "",
    department: "",
    joiningDate: "",
    status: "Active",
    manager: "",
    salary: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
  });

  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  /* =====================================================
     LOAD EMPLOYEE DATA
  ===================================================== */

  useEffect(() => {
    if (!employee) return;

    setFormData({
      fullName: employee.fullName || employee.name || "",
      email: employee.email || "",
      phone: employee.phone || "",
      alternatePhone: employee.alternatePhone || "",
      employeeCode: employee.employeeCode || employee.code || "",
      role: employee.role || "",
      designation: employee.designation || "",
      department: employee.department || "",
      joiningDate: employee.joiningDate || "",
      status: employee.status || "Active",
      manager: employee.manager || "",
      salary: employee.salary || "",
      address: employee.address || "",
      city: employee.city || "",
      state: employee.state || "",
      pincode: employee.pincode || "",
    });
  }, [employee]);

  /* =====================================================
     INPUT HANDLER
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

  const validateForm = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
        formData.email
      )
    ) {
      newErrors.email = "Enter a valid email";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (
      !/^[0-9]{10}$/.test(
        formData.phone.replace(/\D/g, "")
      )
    ) {
      newErrors.phone = "Enter a valid 10 digit phone";
    }

    if (!formData.role.trim()) {
      newErrors.role = "Role is required";
    }

    if (!formData.designation.trim()) {
      newErrors.designation =
        "Designation is required";
    }

    if (!formData.department.trim()) {
      newErrors.department =
        "Department is required";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  /* =====================================================
     SUBMIT
  ===================================================== */

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!employee) return;

    if (!validateForm()) {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });

      return;
    }

    setSaving(true);

    try {
      updateEmployee(id, {
        ...formData,
        phone: formData.phone.replace(/\D/g, ""),
        alternatePhone:
          formData.alternatePhone.replace(
            /\D/g,
            ""
          ),
      });

      navigate(`/employees/${id}`);
    } catch (error) {
      console.error(
        "Unable to update employee:",
        error
      );
    } finally {
      setSaving(false);
    }
  };

  /* =====================================================
     EMPLOYEE NOT FOUND
  ===================================================== */

  if (!employee) {
    return (
      <div className="w-full">
        <div className="flex min-h-[400px] flex-col items-center justify-center rounded-2xl border border-gray-200 bg-white px-5 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-red-50 text-red-500">
            <User size={24} />
          </div>

          <h2 className="mt-4 text-lg font-bold text-gray-900">
            Employee Not Found
          </h2>

          <p className="mt-1 max-w-sm text-sm text-gray-500">
            The employee you are trying to edit
            does not exist.
          </p>

          <button
            type="button"
            onClick={() =>
              navigate("/employees")
            }
            className="mt-5 inline-flex h-10 items-center gap-2 rounded-xl bg-[#16A34A] px-5 text-sm font-semibold text-white transition hover:bg-[#15803D]"
          >
            <ArrowLeft size={16} />
            Back to Employees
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

      <div className="mb-5">
        <button
          type="button"
          onClick={() =>
            navigate(`/employees/${id}`)
          }
          className="mb-4 inline-flex items-center gap-2 text-sm font-semibold text-gray-500 transition hover:text-[#16A34A]"
        >
          <ArrowLeft size={17} />
          Back to Employee
        </button>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-xl font-bold text-gray-900 sm:text-2xl">
              Edit Employee
            </h1>

            <p className="mt-1 text-xs text-gray-500 sm:text-sm">
              Update employee information and
              account details.
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-3 py-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#DCFCE7] text-xs font-bold text-[#15803D]">
              {getInitials(
                formData.fullName
              )}
            </div>

            <div>
              <p className="text-xs font-bold text-gray-800">
                {formData.fullName ||
                  "Employee"}
              </p>

              <p className="text-[11px] text-gray-400">
                {formData.employeeCode ||
                  employee.id}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* =================================================
          FORM
      ================================================= */}

      <form onSubmit={handleSubmit}>
        <div className="space-y-5">
          {/* =================================================
              PERSONAL INFORMATION
          ================================================= */}

          <SectionCard
            icon={<User size={18} />}
            title="Personal Information"
            description="Basic employee information"
          >
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <InputField
                label="Full Name"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Enter full name"
                required
                error={errors.fullName}
                icon={<User size={16} />}
              />

              <InputField
                label="Employee Code"
                name="employeeCode"
                value={formData.employeeCode}
                onChange={handleChange}
                placeholder="EMP-1001"
                icon={<ShieldCheck size={16} />}
              />

              <InputField
                label="Email Address"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="employee@example.com"
                required
                error={errors.email}
                icon={<Mail size={16} />}
              />

              <InputField
                label="Phone Number"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="9876543210"
                required
                error={errors.phone}
                icon={<Phone size={16} />}
              />

              <InputField
                label="Alternate Phone"
                name="alternatePhone"
                value={
                  formData.alternatePhone
                }
                onChange={handleChange}
                placeholder="Optional phone number"
                icon={<Phone size={16} />}
              />
            </div>
          </SectionCard>

          {/* =================================================
              JOB INFORMATION
          ================================================= */}

          <SectionCard
            icon={<Briefcase size={18} />}
            title="Employment Information"
            description="Role, department and employment details"
          >
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <SelectField
                label="Role"
                name="role"
                value={formData.role}
                onChange={handleChange}
                required
                error={errors.role}
                options={[
                  "Owner",
                  "Admin",
                  "HR",
                  "Manager",
                  "TL",
                  "Employee",
                ]}
              />

              <InputField
                label="Designation"
                name="designation"
                value={
                  formData.designation
                }
                onChange={handleChange}
                placeholder="Sales Executive"
                required
                error={errors.designation}
                icon={<Briefcase size={16} />}
              />

              <SelectField
                label="Department"
                name="department"
                value={formData.department}
                onChange={handleChange}
                required
                error={errors.department}
                options={[
                  "Sales",
                  "HR",
                  "Finance",
                  "Operations",
                  "Telecalling",
                  "Management",
                  "IT",
                ]}
              />

              <InputField
                label="Manager / Reporting To"
                name="manager"
                value={formData.manager}
                onChange={handleChange}
                placeholder="Manager name"
                icon={<User size={16} />}
              />

              <InputField
                label="Joining Date"
                name="joiningDate"
                type="date"
                value={
                  formData.joiningDate
                }
                onChange={handleChange}
                icon={<Calendar size={16} />}
              />

              <SelectField
                label="Employment Status"
                name="status"
                value={formData.status}
                onChange={handleChange}
                options={[
                  "Active",
                  "Inactive",
                  "On Leave",
                  "Suspended",
                ]}
              />

              <InputField
                label="Monthly Salary"
                name="salary"
                value={formData.salary}
                onChange={handleChange}
                placeholder="₹ 30,000"
                icon={<Briefcase size={16} />}
              />
            </div>
          </SectionCard>

          {/* =================================================
              ADDRESS
          ================================================= */}

          <SectionCard
            icon={<MapPin size={18} />}
            title="Address Information"
            description="Employee residential address"
          >
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="md:col-span-2">
                <InputField
                  label="Address"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="House number, street, area"
                  icon={<MapPin size={16} />}
                />
              </div>

              <InputField
                label="City"
                name="city"
                value={formData.city}
                onChange={handleChange}
                placeholder="Delhi"
              />

              <InputField
                label="State"
                name="state"
                value={formData.state}
                onChange={handleChange}
                placeholder="Delhi"
              />

              <InputField
                label="Pincode"
                name="pincode"
                value={formData.pincode}
                onChange={handleChange}
                placeholder="110001"
              />
            </div>
          </SectionCard>

          {/* =================================================
              ACTIONS
          ================================================= */}

          <div className="flex flex-col-reverse gap-3 rounded-2xl border border-gray-200 bg-white p-4 sm:flex-row sm:justify-end sm:p-5">
            <button
              type="button"
              onClick={() =>
                navigate(
                  `/employees/${id}`
                )
              }
              className="inline-flex h-11 items-center justify-center rounded-xl border border-gray-200 bg-white px-5 text-sm font-semibold text-gray-600 transition hover:bg-gray-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={saving}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#16A34A] px-6 text-sm font-semibold text-white shadow-sm transition hover:bg-[#15803D] disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Save size={17} />

              {saving
                ? "Saving..."
                : "Save Changes"}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

/* =========================================================
   SECTION CARD
========================================================= */

function SectionCard({
  icon,
  title,
  description,
  children,
}) {
  return (
    <section className="rounded-2xl border border-gray-200 bg-white">
      <div className="border-b border-gray-100 p-4 sm:p-5">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F0FDF4] text-[#16A34A]">
            {icon}
          </div>

          <div>
            <h2 className="text-sm font-bold text-gray-900 sm:text-base">
              {title}
            </h2>

            <p className="mt-0.5 text-xs text-gray-400">
              {description}
            </p>
          </div>
        </div>
      </div>

      <div className="p-4 sm:p-5">
        {children}
      </div>
    </section>
  );
}

/* =========================================================
   INPUT FIELD
========================================================= */

function InputField({
  label,
  name,
  type = "text",
  value,
  onChange,
  placeholder,
  required = false,
  error,
  icon,
}) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-semibold text-gray-700">
        {label}

        {required && (
          <span className="ml-1 text-red-500">
            *
          </span>
        )}
      </label>

      <div className="relative">
        {icon && (
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
            {icon}
          </span>
        )}

        <input
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={`h-11 w-full rounded-xl border bg-white text-sm text-gray-700 outline-none transition placeholder:text-gray-400 ${
            icon
              ? "pl-10 pr-4"
              : "px-4"
          } ${
            error
              ? "border-red-300 focus:border-red-500 focus:ring-2 focus:ring-red-500/10"
              : "border-gray-200 focus:border-[#16A34A] focus:ring-2 focus:ring-[#16A34A]/10"
          }`}
        />
      </div>

      {error && (
        <p className="mt-1 text-xs font-medium text-red-500">
          {error}
        </p>
      )}
    </div>
  );
}

/* =========================================================
   SELECT FIELD
========================================================= */

function SelectField({
  label,
  name,
  value,
  onChange,
  options,
  required = false,
  error,
}) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-semibold text-gray-700">
        {label}

        {required && (
          <span className="ml-1 text-red-500">
            *
          </span>
        )}
      </label>

      <select
        name={name}
        value={value}
        onChange={onChange}
        className={`h-11 w-full rounded-xl border bg-white px-4 text-sm text-gray-700 outline-none transition ${
          error
            ? "border-red-300 focus:border-red-500"
            : "border-gray-200 focus:border-[#16A34A]"
        }`}
      >
        <option value="">
          Select {label}
        </option>

        {options.map((option) => (
          <option
            key={option}
            value={option}
          >
            {option}
          </option>
        ))}
      </select>

      {error && (
        <p className="mt-1 text-xs font-medium text-red-500">
          {error}
        </p>
      )}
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