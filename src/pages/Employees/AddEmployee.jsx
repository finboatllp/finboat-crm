import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  UserPlus,
  User,
  Phone,
  Mail,
  MapPin,
  Briefcase,
  ShieldCheck,
  Calendar,
  Save,
  X,
} from "lucide-react";

export default function AddEmployee() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    alternatePhone: "",
    dateOfBirth: "",
    gender: "",
    address: "",
    city: "",
    state: "",
    pincode: "",

    employeeId: "",
    department: "",
    designation: "",
    role: "",
    reportingManager: "",
    joiningDate: "",
    employmentType: "Full Time",
    branch: "",

    salary: "",
    bankAccount: "",
    ifscCode: "",

    username: "",
    password: "",
    confirmPassword: "",

    status: "Active",
  });

  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  /* =====================================================
     HANDLE INPUT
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

    if (!formData.firstName.trim()) {
      newErrors.firstName = "First name is required";
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = "Last name is required";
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
      !/^[0-9]{10}$/.test(formData.phone)
    ) {
      newErrors.phone =
        "Phone number must be 10 digits";
    }

    if (!formData.department) {
      newErrors.department =
        "Please select department";
    }

    if (!formData.designation.trim()) {
      newErrors.designation =
        "Designation is required";
    }

    if (!formData.role) {
      newErrors.role = "Please select role";
    }

    if (!formData.joiningDate) {
      newErrors.joiningDate =
        "Joining date is required";
    }

    if (
      formData.password &&
      formData.password !==
        formData.confirmPassword
    ) {
      newErrors.confirmPassword =
        "Passwords do not match";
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

    try {
      const employee = {
        ...formData,
        id:
          formData.employeeId ||
          `EMP-${Date.now()}`,
        fullName:
          `${formData.firstName} ${formData.lastName}`.trim(),
        createdAt: new Date().toISOString(),
      };

      /*
       * Temporary localStorage storage.
       * Later this can be replaced with EmployeeContext/API.
       */

      const existingEmployees =
        JSON.parse(
          localStorage.getItem(
            "finboat_employees"
          ) || "[]"
        );

      localStorage.setItem(
        "finboat_employees",
        JSON.stringify([
          employee,
          ...existingEmployees,
        ])
      );

      navigate("/employees");
    } catch (error) {
      console.error(
        "Unable to create employee:",
        error
      );
    } finally {
      setSaving(false);
    }
  };

  /* =====================================================
     CANCEL
  ===================================================== */

  const handleCancel = () => {
    navigate("/employees");
  };

  return (
    <div className="w-full min-w-0 pb-8">
      {/* =================================================
          HEADER
      ================================================= */}

      <div className="mb-6">
        <button
          type="button"
          onClick={handleCancel}
          className="
            mb-4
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
            sm:items-center
            sm:justify-between
          "
        >
          <div>
            <div className="flex items-center gap-3">
              <div
                className="
                  flex
                  h-11
                  w-11
                  items-center
                  justify-center
                  rounded-xl
                  bg-[#DCFCE7]
                  text-[#16A34A]
                "
              >
                <UserPlus size={21} />
              </div>

              <div>
                <h1
                  className="
                    text-xl
                    font-bold
                    text-gray-900
                    sm:text-2xl
                  "
                >
                  Add Employee
                </h1>

                <p
                  className="
                    mt-0.5
                    text-xs
                    text-gray-500
                    sm:text-sm
                  "
                >
                  Create a new employee profile.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-5"
      >
        {/* =================================================
            PERSONAL INFORMATION
        ================================================= */}

        <FormSection
          icon={<User size={18} />}
          title="Personal Information"
          description="Basic employee personal details."
        >
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <InputField
              label="First Name"
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              error={errors.firstName}
              required
              placeholder="Enter first name"
            />

            <InputField
              label="Last Name"
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              error={errors.lastName}
              required
              placeholder="Enter last name"
            />

            <InputField
              label="Email Address"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              error={errors.email}
              required
              placeholder="employee@example.com"
              icon={<Mail size={16} />}
            />

            <InputField
              label="Phone Number"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              error={errors.phone}
              required
              placeholder="10 digit mobile number"
              maxLength={10}
              icon={<Phone size={16} />}
            />

            <InputField
              label="Alternate Phone"
              name="alternatePhone"
              value={formData.alternatePhone}
              onChange={handleChange}
              placeholder="Optional phone number"
              maxLength={10}
            />

            <SelectField
              label="Gender"
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              options={[
                "Male",
                "Female",
                "Other",
              ]}
              placeholder="Select gender"
            />

            <InputField
              label="Date of Birth"
              name="dateOfBirth"
              type="date"
              value={formData.dateOfBirth}
              onChange={handleChange}
            />
          </div>
        </FormSection>

        {/* =================================================
            ADDRESS
        ================================================= */}

        <FormSection
          icon={<MapPin size={18} />}
          title="Address Details"
          description="Employee residential address."
        >
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="md:col-span-2">
              <TextAreaField
                label="Address"
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="Enter complete address"
              />
            </div>

            <InputField
              label="City"
              name="city"
              value={formData.city}
              onChange={handleChange}
              placeholder="Enter city"
            />

            <InputField
              label="State"
              name="state"
              value={formData.state}
              onChange={handleChange}
              placeholder="Enter state"
            />

            <InputField
              label="Pincode"
              name="pincode"
              value={formData.pincode}
              onChange={handleChange}
              placeholder="6 digit pincode"
              maxLength={6}
            />
          </div>
        </FormSection>

        {/* =================================================
            EMPLOYMENT INFORMATION
        ================================================= */}

        <FormSection
          icon={<Briefcase size={18} />}
          title="Employment Information"
          description="Employee role, department and joining details."
        >
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <InputField
              label="Employee ID"
              name="employeeId"
              value={formData.employeeId}
              onChange={handleChange}
              placeholder="Auto-generated if empty"
            />

            <SelectField
              label="Department"
              name="department"
              value={formData.department}
              onChange={handleChange}
              error={errors.department}
              required
              options={[
                "Sales",
                "Operations",
                "Credit",
                "Finance",
                "HR",
                "IT",
                "Marketing",
                "Management",
              ]}
              placeholder="Select department"
            />

            <InputField
              label="Designation"
              name="designation"
              value={formData.designation}
              onChange={handleChange}
              error={errors.designation}
              required
              placeholder="e.g. Sales Executive"
            />

            <SelectField
              label="Role"
              name="role"
              value={formData.role}
              onChange={handleChange}
              error={errors.role}
              required
              options={[
                "Owner",
                "Admin",
                "HR",
                "Manager",
                "TL",
                "Employee",
              ]}
              placeholder="Select role"
            />

            <InputField
              label="Reporting Manager"
              name="reportingManager"
              value={formData.reportingManager}
              onChange={handleChange}
              placeholder="Enter manager name"
            />

            <InputField
              label="Joining Date"
              name="joiningDate"
              type="date"
              value={formData.joiningDate}
              onChange={handleChange}
              error={errors.joiningDate}
              required
            />

            <SelectField
              label="Employment Type"
              name="employmentType"
              value={formData.employmentType}
              onChange={handleChange}
              options={[
                "Full Time",
                "Part Time",
                "Contract",
                "Intern",
              ]}
            />

            <InputField
              label="Branch"
              name="branch"
              value={formData.branch}
              onChange={handleChange}
              placeholder="Enter branch name"
            />

            <InputField
              label="Monthly Salary"
              name="salary"
              type="number"
              value={formData.salary}
              onChange={handleChange}
              placeholder="Enter salary"
            />
          </div>
        </FormSection>

        {/* =================================================
            BANK DETAILS
        ================================================= */}

        <FormSection
          icon={<ShieldCheck size={18} />}
          title="Bank Details"
          description="Employee salary account information."
        >
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <InputField
              label="Bank Account Number"
              name="bankAccount"
              value={formData.bankAccount}
              onChange={handleChange}
              placeholder="Enter account number"
            />

            <InputField
              label="IFSC Code"
              name="ifscCode"
              value={formData.ifscCode}
              onChange={handleChange}
              placeholder="e.g. SBIN0001234"
            />
          </div>
        </FormSection>

        {/* =================================================
            LOGIN ACCESS
        ================================================= */}

        <FormSection
          icon={<ShieldCheck size={18} />}
          title="Login & Access"
          description="Create login credentials for the employee."
        >
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <InputField
              label="Username"
              name="username"
              value={formData.username}
              onChange={handleChange}
              placeholder="Enter username"
            />

            <SelectField
              label="Account Status"
              name="status"
              value={formData.status}
              onChange={handleChange}
              options={[
                "Active",
                "Inactive",
                "Suspended",
              ]}
            />

            <InputField
              label="Password"
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter password"
            />

            <InputField
              label="Confirm Password"
              name="confirmPassword"
              type="password"
              value={formData.confirmPassword}
              onChange={handleChange}
              error={errors.confirmPassword}
              placeholder="Confirm password"
            />
          </div>
        </FormSection>

        {/* =================================================
            ACTIONS
        ================================================= */}

        <div
          className="
            flex
            flex-col-reverse
            gap-3
            rounded-2xl
            border
            border-gray-200
            bg-white
            p-4
            sm:flex-row
            sm:justify-end
            sm:p-5
          "
        >
          <button
            type="button"
            onClick={handleCancel}
            className="
              inline-flex
              h-11
              items-center
              justify-center
              gap-2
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
            <X size={17} />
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
              px-6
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
              : "Create Employee"}
          </button>
        </div>
      </form>
    </div>
  );
}

/* =========================================================
   FORM SECTION
========================================================= */

function FormSection({
  icon,
  title,
  description,
  children,
}) {
  return (
    <section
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
          flex
          items-start
          gap-3
          border-b
          border-gray-100
          px-4
          py-4
          sm:px-5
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
            bg-[#F0FDF4]
            text-[#16A34A]
          "
        >
          {icon}
        </div>

        <div>
          <h2
            className="
              text-sm
              font-bold
              text-gray-800
              sm:text-base
            "
          >
            {title}
          </h2>

          <p
            className="
              mt-0.5
              text-xs
              text-gray-400
            "
          >
            {description}
          </p>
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
  error,
  required = false,
  placeholder,
  maxLength,
  icon,
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="
          mb-1.5
          block
          text-xs
          font-semibold
          text-gray-700
        "
      >
        {label}

        {required && (
          <span className="ml-1 text-red-500">
            *
          </span>
        )}
      </label>

      <div className="relative">
        {icon && (
          <span
            className="
              pointer-events-none
              absolute
              left-3
              top-1/2
              -translate-y-1/2
              text-gray-400
            "
          >
            {icon}
          </span>
        )}

        <input
          id={name}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          maxLength={maxLength}
          className={`
            h-11
            w-full
            rounded-xl
            border
            bg-white
            px-3
            text-sm
            text-gray-700
            outline-none
            transition
            placeholder:text-gray-400
            focus:border-[#16A34A]
            focus:ring-2
            focus:ring-[#16A34A]/10
            ${
              icon
                ? "pl-10"
                : ""
            }
            ${
              error
                ? "border-red-300 focus:border-red-500 focus:ring-red-500/10"
                : "border-gray-200"
            }
          `}
        />
      </div>

      {error && (
        <p
          className="
            mt-1
            text-[11px]
            font-medium
            text-red-500
          "
        >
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
  options = [],
  placeholder = "Select",
  error,
  required = false,
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="
          mb-1.5
          block
          text-xs
          font-semibold
          text-gray-700
        "
      >
        {label}

        {required && (
          <span className="ml-1 text-red-500">
            *
          </span>
        )}
      </label>

      <select
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        className={`
          h-11
          w-full
          rounded-xl
          border
          bg-white
          px-3
          text-sm
          text-gray-700
          outline-none
          transition
          focus:border-[#16A34A]
          focus:ring-2
          focus:ring-[#16A34A]/10
          ${
            error
              ? "border-red-300"
              : "border-gray-200"
          }
        `}
      >
        {!value && (
          <option value="">
            {placeholder}
          </option>
        )}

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
        <p
          className="
            mt-1
            text-[11px]
            font-medium
            text-red-500
          "
        >
          {error}
        </p>
      )}
    </div>
  );
}

/* =========================================================
   TEXT AREA
========================================================= */

function TextAreaField({
  label,
  name,
  value,
  onChange,
  placeholder,
  required = false,
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="
          mb-1.5
          block
          text-xs
          font-semibold
          text-gray-700
        "
      >
        {label}

        {required && (
          <span className="ml-1 text-red-500">
            *
          </span>
        )}
      </label>

      <textarea
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        rows={4}
        className="
          w-full
          resize-none
          rounded-xl
          border
          border-gray-200
          bg-white
          px-3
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
  );
}