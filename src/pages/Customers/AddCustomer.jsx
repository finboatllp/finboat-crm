
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  User,
  Phone,
  Mail,
  MapPin,
  BriefcaseBusiness,
  CreditCard,
  Save,
  X,
} from "lucide-react";

import { useCustomers } from "../../context/CustomerContext";

export default function AddCustomer() {
  const navigate = useNavigate();
  const { addCustomer } = useCustomers();

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    dateOfBirth: "",
    gender: "",
    panNumber: "",
    aadhaarNumber: "",
    occupation: "",
    companyName: "",
    monthlyIncome: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    loanType: "",
    loanAmount: "",
    source: "",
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

    if (errors[name]) {
      setErrors((previous) => ({
        ...previous,
        [name]: "",
      }));
    }
  };

  /* =====================================================
     VALIDATION
  ===================================================== */

  const validateForm = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full name is required.";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required.";
    } else if (
      !/^[6-9]\d{9}$/.test(
        formData.phone.replace(/\D/g, "")
      )
    ) {
      newErrors.phone = "Enter a valid 10 digit phone number.";
    }

    if (
      formData.email.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
        formData.email
      )
    ) {
      newErrors.email = "Enter a valid email address.";
    }

    if (
      formData.panNumber.trim() &&
      !/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(
        formData.panNumber.toUpperCase()
      )
    ) {
      newErrors.panNumber = "Enter a valid PAN number.";
    }

    if (
      formData.pincode.trim() &&
      !/^\d{6}$/.test(formData.pincode)
    ) {
      newErrors.pincode = "Enter a valid 6 digit pincode.";
    }

    if (!formData.loanType) {
      newErrors.loanType = "Please select loan type.";
    }

    if (!formData.loanAmount.trim()) {
      newErrors.loanAmount = "Loan amount is required.";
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
      const customer = addCustomer({
        ...formData,
        fullName: formData.fullName.trim(),
        phone: formData.phone.replace(/\D/g, ""),
        email: formData.email.trim().toLowerCase(),
        panNumber: formData.panNumber
          .trim()
          .toUpperCase(),
        aadhaarNumber: formData.aadhaarNumber
          .replace(/\D/g, ""),
      });

      if (customer?.id) {
        navigate(`/customers/${customer.id}`);
      } else {
        navigate("/customers");
      }
    } catch (error) {
      console.error(
        "Unable to create customer:",
        error
      );
      setSaving(false);
    }
  };

  /* =====================================================
     CANCEL
  ===================================================== */

  const handleCancel = () => {
    navigate("/customers");
  };

  return (
    <div className="w-full min-w-0">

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
          Back to Customers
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
            Add Customer
          </h1>

          <p
            className="
              mt-1
              text-xs
              text-gray-500
              sm:text-sm
            "
          >
            Add a new customer to your CRM.
          </p>
        </div>

      </div>

      {/* =================================================
          FORM
      ================================================= */}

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
          description="Basic customer information."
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
              label="Phone Number"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Enter 10 digit mobile number"
              required
              maxLength={10}
              error={errors.phone}
              icon={<Phone size={16} />}
            />

            <InputField
              label="Email Address"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="customer@example.com"
              error={errors.email}
              icon={<Mail size={16} />}
            />

            <InputField
              label="Date of Birth"
              name="dateOfBirth"
              type="date"
              value={formData.dateOfBirth}
              onChange={handleChange}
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
              label="PAN Number"
              name="panNumber"
              value={formData.panNumber}
              onChange={handleChange}
              placeholder="ABCDE1234F"
              maxLength={10}
              error={errors.panNumber}
              icon={<CreditCard size={16} />}
            />

            <InputField
              label="Aadhaar Number"
              name="aadhaarNumber"
              value={formData.aadhaarNumber}
              onChange={handleChange}
              placeholder="Enter 12 digit Aadhaar"
              maxLength={12}
              icon={<CreditCard size={16} />}
            />

          </div>

        </FormSection>

        {/* =================================================
            EMPLOYMENT
        ================================================= */}

        <FormSection
          icon={<BriefcaseBusiness size={18} />}
          title="Employment & Income"
          description="Customer occupation and income details."
        >

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">

            <SelectField
              label="Occupation"
              name="occupation"
              value={formData.occupation}
              onChange={handleChange}
              options={[
                "Salaried",
                "Self Employed",
                "Business",
                "Professional",
                "Student",
                "Retired",
                "Other",
              ]}
              placeholder="Select occupation"
            />

            <InputField
              label="Company / Business Name"
              name="companyName"
              value={formData.companyName}
              onChange={handleChange}
              placeholder="Enter company name"
            />

            <InputField
              label="Monthly Income"
              name="monthlyIncome"
              type="number"
              value={formData.monthlyIncome}
              onChange={handleChange}
              placeholder="₹ Enter monthly income"
            />

          </div>

        </FormSection>

        {/* =================================================
            ADDRESS
        ================================================= */}

        <FormSection
          icon={<MapPin size={18} />}
          title="Address"
          description="Customer residential address."
        >

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

            <div className="md:col-span-2">
              <label className="mb-1.5 block text-xs font-semibold text-gray-600">
                Address
              </label>

              <textarea
                name="address"
                value={formData.address}
                onChange={handleChange}
                rows={3}
                placeholder="Enter complete address"
                className="
                  w-full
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
              error={errors.pincode}
            />

          </div>

        </FormSection>

        {/* =================================================
            LOAN INFORMATION
        ================================================= */}

        <FormSection
          icon={<CreditCard size={18} />}
          title="Loan Information"
          description="Loan requirement and customer source."
        >

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

            <SelectField
              label="Loan Type"
              name="loanType"
              value={formData.loanType}
              onChange={handleChange}
              required
              options={[
                "Personal Loan",
                "Home Loan",
                "Business Loan",
                "Loan Against Property",
                "Education Loan",
                "Vehicle Loan",
                "Gold Loan",
                "Other",
              ]}
              placeholder="Select loan type"
              error={errors.loanType}
            />

            <InputField
              label="Loan Amount"
              name="loanAmount"
              type="number"
              value={formData.loanAmount}
              onChange={handleChange}
              placeholder="Enter required loan amount"
              required
              error={errors.loanAmount}
            />

            <SelectField
              label="Lead Source"
              name="source"
              value={formData.source}
              onChange={handleChange}
              options={[
                "Website",
                "Referral",
                "Facebook",
                "Instagram",
                "Google",
                "Calling",
                "Walk-in",
                "Partner",
                "Other",
              ]}
              placeholder="Select source"
            />

            <SelectField
              label="Customer Status"
              name="status"
              value={formData.status}
              onChange={handleChange}
              options={[
                "Active",
                "Inactive",
                "Converted",
                "Closed",
              ]}
              placeholder="Select status"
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
            {saving ? "Saving..." : "Save Customer"}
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
          mb-5
          flex
          items-start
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
            rounded-xl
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

      {children}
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
  maxLength,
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
          text-gray-600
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
            ${
              icon
                ? "pl-10"
                : "px-4"
            }
            pr-4
            text-sm
            text-gray-700
            outline-none
            transition
            placeholder:text-gray-400
            ${
              error
                ? "border-red-300 focus:border-red-500 focus:ring-2 focus:ring-red-500/10"
                : "border-gray-200 focus:border-[#16A34A] focus:ring-2 focus:ring-[#16A34A]/10"
            }
          `}
        />

      </div>

      {error && (
        <p className="mt-1.5 text-xs text-red-500">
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
  placeholder = "Select",
  required = false,
  error,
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
          text-gray-600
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
          px-4
          text-sm
          text-gray-700
          outline-none
          transition
          ${
            error
              ? "border-red-300 focus:border-red-500"
              : "border-gray-200 focus:border-[#16A34A]"
          }
        `}
      >
        <option value="">
          {placeholder}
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
        <p className="mt-1.5 text-xs text-red-500">
          {error}
        </p>
      )}
    </div>
  );
}

