import { useEffect, useState } from "react";
import {
  ArrowLeft,
  Save,
  UserRound,
  Wallet,
  FileText,
} from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";


import { useLeads } from "../../context/LeadContext";

export default function EditLead() {
  const navigate = useNavigate();
  const { id } = useParams();

  /* =====================================================
     FIND LEAD
  ===================================================== */
const {
  getLeadById,
  updateLead,
} = useLeads();

const lead = getLeadById(id);


  /* =====================================================
     FORM STATE
  ===================================================== */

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

  const [saving, setSaving] = useState(false);

  /* =====================================================
     LOAD LEAD DATA
  ===================================================== */

  useEffect(() => {
    if (lead) {
      setFormData({
        fullName: lead.fullName || "",
        phone: lead.phone || "",
        email: lead.email || "",
        source: lead.source || "",
        city: lead.city || "",
        occupation: lead.occupation || "",
        loanType: lead.loanType || "",
        loanAmount: lead.loanAmount || "",
        monthlyIncome: lead.monthlyIncome || "",
        remarks: lead.remarks || "",
        assignedTo: lead.assignedTo || "",
        branch: lead.branch || "",
      });
    }
  }, [id]);

  /* =====================================================
     NOT FOUND
  ===================================================== */

  if (!lead) {
    return (
      <div className="flex min-h-[400px] items-center justify-center px-4">
        <div className="text-center">
          <h2 className="text-xl font-bold text-gray-900">
            Lead Not Found
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            The lead you are trying to edit does not exist.
          </p>

          <button
            type="button"
            onClick={() => navigate("/leads")}
            className="
              mt-5
              rounded-xl
              bg-[#16A34A]
              px-5
              py-2.5
              text-sm
              font-semibold
              text-white
              transition
              hover:bg-[#15803D]
            "
          >
            Back to Leads
          </button>
        </div>
      </div>
    );
  }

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
     SAVE
  ===================================================== */
const handleSubmit = (event) => {
  event.preventDefault();

  setSaving(true);

  updateLead(id, {
    ...formData,
  });

  setTimeout(() => {
    setSaving(false);

    navigate(`/leads/${id}`);
  }, 700);
};
 
  /* =====================================================
     BACK
  ===================================================== */

  const handleBack = () => {
    navigate(`/leads/${id}`);
  };

  return (
    <div className="w-full min-w-0">

      {/* =================================================
          PAGE HEADER
      ================================================= */}

      <div className="mb-5">

        {/* BREADCRUMB */}

        <div className="flex items-center gap-2 text-xs text-gray-400">
          <button
            type="button"
            onClick={() => navigate("/leads")}
            className="transition hover:text-[#16A34A]"
          >
            Leads
          </button>

          <span>/</span>

          <button
            type="button"
            onClick={handleBack}
            className="transition hover:text-[#16A34A]"
          >
            {lead.fullName}
          </button>

          <span>/</span>

          <span>Edit Lead</span>
        </div>

        {/* HEADER */}

        <div
          className="
            mt-4
            flex
            flex-col
            gap-4
            lg:flex-row
            lg:items-center
            lg:justify-between
          "
        >

          {/* LEFT */}

          <div className="flex min-w-0 items-center gap-3">

            {/* BACK */}

            <button
              type="button"
              onClick={handleBack}
              aria-label="Back to lead details"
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

            {/* AVATAR */}

            <div
              className="
                hidden
                h-11
                w-11
                shrink-0
                items-center
                justify-center
                rounded-full
                bg-[#DCFCE7]
                text-sm
                font-bold
                text-[#15803D]
                sm:flex
              "
            >
              {getInitials(lead.fullName)}
            </div>

            {/* TITLE */}

            <div className="min-w-0">
              <h1
                className="
                  truncate
                  text-xl
                  font-bold
                  text-gray-900
                  sm:text-2xl
                "
              >
                Edit Lead
              </h1>

              <p className="mt-1 text-xs text-gray-400 sm:text-sm">
                Update information for {lead.fullName}
              </p>
            </div>
          </div>

          {/* LEAD ID */}

          <div
            className="
              w-fit
              rounded-xl
              border
              border-gray-200
              bg-white
              px-4
              py-2
            "
          >
            <p className="text-[10px] font-semibold uppercase tracking-wide text-gray-400">
              Lead ID
            </p>

            <p className="mt-0.5 text-sm font-bold text-gray-700">
              {lead.id}
            </p>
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

            {/* CANCEL */}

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
                hover:border-gray-300
                hover:bg-gray-50
                disabled:cursor-not-allowed
                disabled:opacity-50
              "
            >
              Cancel
            </button>

            {/* SAVE */}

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

              {saving ? "Saving..." : "Save Changes"}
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

/* =========================================================
   INITIALS
========================================================= */

function getInitials(name) {
  if (!name) return "LD";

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