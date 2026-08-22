import { useState } from "react";
import {
  ArrowLeft,
  Save,
  UserRound,
  Wallet,
  FileText,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import { useLeads } from "../../context/LeadContext";

export default function AddLead() {
  const navigate = useNavigate();

  const { addLead } = useLeads();

  const [saving, setSaving] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    source: "",
    city: "",
    occupation: "",
    loanType: "",
    loanAmount: "",
    monthlyIncome: "",
    remarks: "",
    assignedTo: "",
    branch: "",
  });

  /* =====================================================
     INPUT CHANGE
  ===================================================== */

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  /* =====================================================
     SAVE LEAD
  ===================================================== */

  const handleSubmit = (event) => {
    event.preventDefault();

    setSaving(true);

    const newLead = {
      id: `LD-${Date.now()}`,

      ...formData,

      status: "New",

      documents: [],

      followUpDate: "Not Scheduled",

      createdDate: new Date().toLocaleDateString(
        "en-IN",
        {
          day: "2-digit",
          month: "short",
          year: "numeric",
        }
      ),
    };

    addLead(newLead);

    setTimeout(() => {
      setSaving(false);

      navigate("/leads");
    }, 500);
  };

  /* =====================================================
     BACK
  ===================================================== */

  const handleBack = () => {
    navigate("/leads");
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
            flex-wrap
            items-center
            gap-2
            text-xs
            text-gray-400
          "
        >
          <button
            type="button"
            onClick={handleBack}
            className="transition hover:text-[#16A34A]"
          >
            Leads
          </button>

          <span>/</span>

          <span>Add Lead</span>
        </div>

        <div
          className="
            mt-4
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
              onClick={handleBack}
              aria-label="Back to leads"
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
                hover:text-[#16A34A]
              "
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
                Add Lead
              </h1>

              <p className="mt-1 text-xs text-gray-400 sm:text-sm">
                Create a new lead in the CRM.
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
            title="Personal Information"
            icon={UserRound}
          >
            <div
              className="
                grid
                grid-cols-1
                gap-4
                md:grid-cols-2
              "
            >

              <InputField
                label="Full Name"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                required
              />

              <InputField
                label="Mobile Number"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
              />

              <InputField
                label="Email Address"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
              />

              <InputField
                label="City"
                name="city"
                value={formData.city}
                onChange={handleChange}
              />

              <InputField
                label="Occupation"
                name="occupation"
                value={formData.occupation}
                onChange={handleChange}
              />

              <SelectField
                label="Lead Source"
                name="source"
                value={formData.source}
                onChange={handleChange}
                options={[
                  "Website",
                  "Facebook",
                  "Instagram",
                  "Google",
                  "Referral",
                  "Walk-in",
                  "Other",
                ]}
                required
              />

            </div>
          </SectionCard>

          {/* =================================================
              LOAN INFORMATION
          ================================================= */}

          <SectionCard
            title="Loan Information"
            icon={Wallet}
          >
            <div
              className="
                grid
                grid-cols-1
                gap-4
                md:grid-cols-3
              "
            >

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
                  "Loan Against Property",
                ]}
                required
              />

              <InputField
                label="Loan Amount"
                name="loanAmount"
                value={formData.loanAmount}
                onChange={handleChange}
                required
              />

              <InputField
                label="Monthly Income"
                name="monthlyIncome"
                value={formData.monthlyIncome}
                onChange={handleChange}
              />

            </div>
          </SectionCard>

          {/* =================================================
              ASSIGNMENT
          ================================================= */}

          <SectionCard
            title="Assignment"
            icon={UserRound}
          >
            <div
              className="
                grid
                grid-cols-1
                gap-4
                md:grid-cols-2
              "
            >

              <InputField
                label="Assigned To"
                name="assignedTo"
                value={formData.assignedTo}
                onChange={handleChange}
              />

              <InputField
                label="Branch"
                name="branch"
                value={formData.branch}
                onChange={handleChange}
              />

            </div>
          </SectionCard>

          {/* =================================================
              REMARKS
          ================================================= */}

          <SectionCard
            title="Remarks"
            icon={FileText}
          >
            <div>

              <label
                htmlFor="remarks"
                className="
                  mb-1.5
                  block
                  text-xs
                  font-semibold
                  text-gray-600
                "
              >
                Remarks
              </label>

              <textarea
                id="remarks"
                name="remarks"
                rows={5}
                value={formData.remarks}
                onChange={handleChange}
                placeholder="Enter lead remarks..."
                className="
                  w-full
                  resize-none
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
          </SectionCard>

          {/* =================================================
              ACTIONS
          ================================================= */}

          <div
            className="
              flex
              flex-col-reverse
              gap-3
              sm:flex-row
              sm:justify-end
            "
          >

            <button
              type="button"
              onClick={handleBack}
              disabled={saving}
              className="
                inline-flex
                h-11
                items-center
                justify-center
                rounded-xl
                border
                border-gray-200
                bg-white
                px-6
                text-sm
                font-semibold
                text-gray-600
                transition
                hover:bg-gray-50
                disabled:cursor-not-allowed
                disabled:opacity-50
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
                ? "Creating..."
                : "Create Lead"}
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
  title,
  icon: Icon,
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
          <Icon size={17} />
        </div>

        <h2
          className="
            text-sm
            font-bold
            text-gray-900
            sm:text-base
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
  type = "text",
  value,
  onChange,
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

      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        required={required}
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
          placeholder:text-gray-400
          focus:border-[#16A34A]
          focus:ring-2
          focus:ring-[#16A34A]/10
        "
      />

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
        required={required}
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