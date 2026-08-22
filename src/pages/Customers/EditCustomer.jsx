import { useEffect, useState } from "react";
import {
  ArrowLeft,
  Save,
  User,
  Phone,
  Mail,
  MapPin,
  BriefcaseBusiness,
  CreditCard,
  FileText,
  Upload,
  X,
  IndianRupee,
  AlertCircle,
} from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";

import { useCustomers } from "../../context/CustomerContext";

export default function EditCustomer() {
  const navigate = useNavigate();
  const { id } = useParams();

  const {
    getCustomerById,
    updateCustomer,
  } = useCustomers();

  const customer = getCustomerById(id);

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    dateOfBirth: "",
    gender: "",
    panNumber: "",
    aadhaarNumber: "",

    employmentType: "",
    companyName: "",
    monthlyIncome: "",

    address: "",
    city: "",
    state: "",
    pincode: "",

    loanType: "",
    loanAmount: "",
    loanStatus: "",
    source: "",

    status: "Active",
    assignedTo: "",
    notes: "",

    documents: [],
  });

  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [showSuccess, setShowSuccess] =
    useState(false);

  /* =====================================================
     LOAD CUSTOMER
  ===================================================== */

  useEffect(() => {
    if (!customer) {
      return;
    }

    setFormData({
      fullName: customer.fullName || "",
      phone: customer.phone || "",
      email: customer.email || "",
      dateOfBirth:
        customer.dateOfBirth || "",
      gender: customer.gender || "",
      panNumber:
        customer.panNumber || "",
      aadhaarNumber:
        customer.aadhaarNumber || "",

      employmentType:
        customer.employmentType || "",
      companyName:
        customer.companyName || "",
      monthlyIncome:
        customer.monthlyIncome || "",

      address: customer.address || "",
      city: customer.city || "",
      state: customer.state || "",
      pincode:
        customer.pincode || "",

      loanType:
        customer.loanType || "",
      loanAmount:
        customer.loanAmount || "",
      loanStatus:
        customer.loanStatus || "",
      source:
        customer.source || "",

      status:
        customer.status || "Active",
      assignedTo:
        customer.assignedTo || "",
      notes:
        customer.notes || "",

      documents: Array.isArray(
        customer.documents
      )
        ? customer.documents
        : [],
    });
  }, [customer]);

  /* =====================================================
     CUSTOMER NOT FOUND
  ===================================================== */

  if (!customer) {
    return (
      <div className="w-full min-w-0">
        <div
          className="
            flex
            min-h-[450px]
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
            Customer not found
          </h2>

          <p
            className="
              mt-1
              max-w-sm
              text-sm
              leading-6
              text-gray-500
            "
          >
            The customer you are trying to edit
            does not exist.
          </p>

          <button
            type="button"
            onClick={() =>
              navigate("/customers")
            }
            className="
              mt-5
              inline-flex
              h-10
              items-center
              gap-2
              rounded-xl
              bg-[#16A34A]
              px-4
              text-sm
              font-semibold
              text-white
              transition
              hover:bg-[#15803D]
            "
          >
            <ArrowLeft size={16} />
            Back to Customers
          </button>
        </div>
      </div>
    );
  }

  /* =====================================================
     INPUT HANDLER
  ===================================================== */

  const handleChange = (event) => {
    const {
      name,
      value,
    } = event.target;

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

  const validate = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName =
        "Full name is required.";
    }

    if (!formData.phone.trim()) {
      newErrors.phone =
        "Phone number is required.";
    } else if (
      !/^[6-9]\d{9}$/.test(
        formData.phone.replace(/\D/g, "")
      )
    ) {
      newErrors.phone =
        "Enter a valid 10-digit phone number.";
    }

    if (
      formData.email.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
        formData.email.trim()
      )
    ) {
      newErrors.email =
        "Enter a valid email address.";
    }

    if (
      formData.pincode &&
      !/^\d{6}$/.test(
        formData.pincode
      )
    ) {
      newErrors.pincode =
        "Pincode must be 6 digits.";
    }

    setErrors(newErrors);

    return (
      Object.keys(newErrors).length === 0
    );
  };

  /* =====================================================
     SUBMIT
  ===================================================== */

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!validate()) {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });

      return;
    }

    setSaving(true);

    const updatedCustomer = {
      ...formData,

      id: customer.id,

      fullName:
        formData.fullName.trim(),

      phone:
        formData.phone.replace(
          /\D/g,
          ""
        ),

      email:
        formData.email.trim(),

      updatedAt:
        new Date().toISOString(),

      createdAt:
        customer.createdAt ||
        new Date().toISOString(),
    };

    updateCustomer(
      customer.id,
      updatedCustomer
    );

    setTimeout(() => {
      setSaving(false);
      setShowSuccess(true);

      setTimeout(() => {
        navigate(
          `/customers/${customer.id}`
        );
      }, 700);
    }, 300);
  };

  /* =====================================================
     CANCEL
  ===================================================== */

  const handleCancel = () => {
    navigate(
      `/customers/${customer.id}`
    );
  };

  /* =====================================================
     DOCUMENT ADD
  ===================================================== */

  const handleDocuments = (
    event
  ) => {
    const files = Array.from(
      event.target.files || []
    );

    if (!files.length) {
      return;
    }

    const newDocuments =
      files.map((file) => ({
        id: `DOC-${Date.now()}-${Math.random()
          .toString(36)
          .slice(2, 8)}`,
        name: file.name,
        type: file.type,
        size: file.size,
        createdAt:
          new Date().toISOString(),
      }));

    setFormData((previous) => ({
      ...previous,
      documents: [
        ...(previous.documents || []),
        ...newDocuments,
      ],
    }));

    event.target.value = "";
  };

  /* =====================================================
     DOCUMENT DELETE
  ===================================================== */

  const removeDocument = (
    documentId
  ) => {
    setFormData((previous) => ({
      ...previous,
      documents: (
        previous.documents || []
      ).filter(
        (document) =>
          document.id !== documentId
      ),
    }));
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
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleCancel}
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
                hover:bg-[#F0FDF4]
                hover:text-[#16A34A]
              "
              title="Back"
            >
              <ArrowLeft size={18} />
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
                Edit Customer
              </h1>

              <p
                className="
                  mt-1
                  text-xs
                  text-gray-500
                  sm:text-sm
                "
              >
                Update customer information.
              </p>
            </div>
          </div>

          <div
            className="
              rounded-lg
              bg-gray-100
              px-3
              py-2
              text-xs
              font-semibold
              text-gray-500
            "
          >
            ID: {customer.id}
          </div>
        </div>
      </div>

      {/* =================================================
          SUCCESS MESSAGE
      ================================================= */}

      {showSuccess && (
        <div
          className="
            mb-5
            flex
            items-center
            gap-3
            rounded-xl
            border
            border-green-200
            bg-green-50
            px-4
            py-3
            text-sm
            font-semibold
            text-green-700
          "
        >
          <div
            className="
              flex
              h-7
              w-7
              items-center
              justify-center
              rounded-full
              bg-green-500
              text-white
            "
          >
            ✓
          </div>

          Customer updated successfully.
        </div>
      )}

      {/* =================================================
          VALIDATION SUMMARY
      ================================================= */}

      {Object.keys(errors).length >
        0 && (
        <div
          className="
            mb-5
            rounded-xl
            border
            border-red-200
            bg-red-50
            p-4
          "
        >
          <div className="flex gap-3">
            <AlertCircle
              size={18}
              className="
                mt-0.5
                shrink-0
                text-red-500
              "
            />

            <div>
              <p
                className="
                  text-sm
                  font-bold
                  text-red-700
                "
              >
                Please fix the following
                errors:
              </p>

              <ul
                className="
                  mt-2
                  list-disc
                  space-y-1
                  pl-5
                  text-xs
                  text-red-600
                "
              >
                {Object.values(
                  errors
                ).map((error, index) => (
                  <li key={index}>
                    {error}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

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
          title="Personal Information"
          icon={<User size={17} />}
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
            />

            <InputField
              label="Phone Number"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="10-digit phone number"
              required
              maxLength={10}
              error={errors.phone}
            />

            <InputField
              label="Email Address"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="customer@example.com"
              type="email"
              error={errors.email}
            />

            <InputField
              label="Date of Birth"
              name="dateOfBirth"
              value={formData.dateOfBirth}
              onChange={handleChange}
              type="date"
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
            />

            <InputField
              label="PAN Number"
              name="panNumber"
              value={formData.panNumber}
              onChange={handleChange}
              placeholder="ABCDE1234F"
              maxLength={10}
            />

            <InputField
              label="Aadhaar Number"
              name="aadhaarNumber"
              value={
                formData.aadhaarNumber
              }
              onChange={handleChange}
              placeholder="12 digit Aadhaar"
              maxLength={12}
            />

            <SelectField
              label="Customer Status"
              name="status"
              value={formData.status}
              onChange={handleChange}
              options={[
                "Active",
                "Inactive",
                "Pending",
                "Blocked",
              ]}
            />
          </div>
        </FormSection>

        {/* =================================================
            EMPLOYMENT INFORMATION
        ================================================= */}

        <FormSection
          title="Employment Information"
          icon={
            <BriefcaseBusiness
              size={17}
            />
          }
        >
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <SelectField
              label="Employment Type"
              name="employmentType"
              value={
                formData.employmentType
              }
              onChange={handleChange}
              options={[
                "Salaried",
                "Self Employed",
                "Business Owner",
                "Professional",
                "Student",
                "Retired",
                "Other",
              ]}
            />

            <InputField
              label="Company / Business Name"
              name="companyName"
              value={
                formData.companyName
              }
              onChange={handleChange}
              placeholder="Enter company or business name"
            />

            <InputField
              label="Monthly Income"
              name="monthlyIncome"
              value={
                formData.monthlyIncome
              }
              onChange={handleChange}
              placeholder="Enter monthly income"
              type="number"
              icon={
                <IndianRupee
                  size={15}
                />
              }
            />

            <InputField
              label="Assigned To"
              name="assignedTo"
              value={
                formData.assignedTo
              }
              onChange={handleChange}
              placeholder="Employee / Manager"
            />
          </div>
        </FormSection>

        {/* =================================================
            ADDRESS
        ================================================= */}

        <FormSection
          title="Address Information"
          icon={<MapPin size={17} />}
        >
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <TextAreaField
              label="Address"
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="Enter complete address"
              className="md:col-span-2"
            />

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
          title="Loan Information"
          icon={
            <CreditCard size={17} />
          }
        >
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <SelectField
              label="Loan Type"
              name="loanType"
              value={formData.loanType}
              onChange={handleChange}
              options={[
                "Personal Loan",
                "Home Loan",
                "Business Loan",
                "Car Loan",
                "Education Loan",
                "Gold Loan",
                "Loan Against Property",
                "Other",
              ]}
            />

            <InputField
              label="Loan Amount"
              name="loanAmount"
              value={
                formData.loanAmount
              }
              onChange={handleChange}
              placeholder="Enter loan amount"
              type="number"
              icon={
                <IndianRupee
                  size={15}
                />
              }
            />

            <SelectField
              label="Loan Status"
              name="loanStatus"
              value={
                formData.loanStatus
              }
              onChange={handleChange}
              options={[
                "Pending",
                "Under Review",
                "Approved",
                "Active",
                "Rejected",
                "Closed",
              ]}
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
                "Walk-in",
                "Partner",
                "Other",
              ]}
            />
          </div>
        </FormSection>

        {/* =================================================
            DOCUMENTS
        ================================================= */}

        <FormSection
          title="Documents"
          icon={<FileText size={17} />}
        >
          <div
            className="
              rounded-2xl
              border
              border-dashed
              border-gray-300
              bg-gray-50
              p-5
              text-center
            "
          >
            <div
              className="
                mx-auto
                flex
                h-12
                w-12
                items-center
                justify-center
                rounded-xl
                bg-white
                text-[#16A34A]
                shadow-sm
              "
            >
              <Upload size={21} />
            </div>

            <p
              className="
                mt-3
                text-sm
                font-bold
                text-gray-700
              "
            >
              Upload Documents
            </p>

            <p
              className="
                mt-1
                text-xs
                text-gray-400
              "
            >
              PDF, JPG, JPEG or PNG
            </p>

            <label
              className="
                mt-4
                inline-flex
                h-9
                cursor-pointer
                items-center
                gap-2
                rounded-lg
                bg-[#16A34A]
                px-4
                text-xs
                font-semibold
                text-white
                transition
                hover:bg-[#15803D]
              "
            >
              <Upload size={14} />

              Choose Files

              <input
                type="file"
                multiple
                accept=".pdf,.jpg,.jpeg,.png"
                onChange={
                  handleDocuments
                }
                className="hidden"
              />
            </label>
          </div>

          {formData.documents?.length >
            0 && (
            <div className="mt-4 space-y-2">
              {formData.documents.map(
                (document, index) => (
                  <div
                    key={
                      document.id ||
                      index
                    }
                    className="
                      flex
                      items-center
                      gap-3
                      rounded-xl
                      border
                      border-gray-200
                      bg-white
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
                        bg-[#F0FDF4]
                        text-[#16A34A]
                      "
                    >
                      <FileText
                        size={16}
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p
                        className="
                          truncate
                          text-xs
                          font-semibold
                          text-gray-700
                        "
                      >
                        {document.name ||
                          document.fileName ||
                          "Document"}
                      </p>

                      {document.type && (
                        <p
                          className="
                            mt-0.5
                            truncate
                            text-[10px]
                            text-gray-400
                          "
                        >
                          {document.type}
                        </p>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        removeDocument(
                          document.id
                        )
                      }
                      className="
                        flex
                        h-8
                        w-8
                        shrink-0
                        items-center
                        justify-center
                        rounded-lg
                        text-gray-400
                        transition
                        hover:bg-red-50
                        hover:text-red-500
                      "
                      title="Remove document"
                    >
                      <X size={15} />
                    </button>
                  </div>
                )
              )}
            </div>
          )}
        </FormSection>

        {/* =================================================
            NOTES
        ================================================= */}

        <FormSection
          title="Notes"
          icon={<FileText size={17} />}
        >
          <TextAreaField
            label="Customer Notes"
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            placeholder="Add any additional notes about this customer..."
            rows={5}
          />
        </FormSection>

        {/* =================================================
            ACTIONS
        ================================================= */}

        <div
          className="
            sticky
            bottom-0
            z-20
            -mx-1
            border-t
            border-gray-200
            bg-gray-50/95
            px-1
            py-4
            backdrop-blur
          "
        >
          <div
            className="
              flex
              flex-col-reverse
              gap-2
              sm:flex-row
              sm:justify-end
            "
          >
            <button
              type="button"
              onClick={handleCancel}
              className="
                inline-flex
                h-11
                w-full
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
                sm:w-auto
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
                w-full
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
                sm:w-auto
              "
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
   FORM SECTION
========================================================= */

function FormSection({
  title,
  icon,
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
          items-center
          gap-2.5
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

        <h2
          className="
            text-sm
            font-bold
            text-gray-800
          "
        >
          {title}
        </h2>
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
  value,
  onChange,
  placeholder,
  type = "text",
  required = false,
  error,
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
            text-sm
            text-gray-700
            outline-none
            transition
            placeholder:text-gray-400
            ${
              icon
                ? "pl-9 pr-4"
                : "px-4"
            }
            ${
              error
                ? "border-red-300 focus:border-red-500 focus:ring-2 focus:ring-red-500/10"
                : "border-gray-200 focus:border-[#16A34A] focus:ring-2 focus:ring-[#16A34A]/10"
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
          transition
          focus:border-[#16A34A]
          focus:ring-2
          focus:ring-[#16A34A]/10
        "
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
    </div>
  );
}

/* =========================================================
   TEXTAREA FIELD
========================================================= */

function TextAreaField({
  label,
  name,
  value,
  onChange,
  placeholder,
  rows = 4,
  className = "",
}) {
  return (
    <div className={className}>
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
      </label>

      <textarea
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        rows={rows}
        className="
          w-full
          resize-y
          rounded-xl
          border
          border-gray-200
          bg-white
          px-4
          py-3
          text-sm
          leading-6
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

