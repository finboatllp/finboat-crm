import { useState } from "react";
import {
  ArrowLeft,
  FileText,
  Save,
  UserRound,
  Wallet,
} from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";

export default function LeadEdit() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "Rahul Sharma",
    phone: "9876543210",
    email: "rahul.sharma@gmail.com",
    city: "New Delhi",
    occupation: "Business Owner",
    monthlyIncome: "75000",

    loanType: "Personal Loan",
    loanAmount: "500000",

    source: "Website",
    assignedTo: "Amit Kumar",

    status: "Qualified",

    remarks:
      "Customer is interested in a personal loan and has requested a call regarding eligibility and documentation.",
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
     SAVE
  ===================================================== */

  const handleSubmit = (event) => {
    event.preventDefault();

    setLoading(true);

    console.log("Updated Lead:", {
      id,
      ...formData,
    });

    /*
      Backend API baad mein yahan connect hogi.
    */

    setTimeout(() => {
      setLoading(false);

      navigate(`/leads/${id}`);
    }, 700);
  };

  return (
    <div className="w-full min-w-0">

      {/* =================================================
          HEADER
      ================================================= */}

      <div className="mb-5">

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
            onClick={() =>
              navigate(`/leads/${id}`)
            }
            className="transition hover:text-[#16A34A]"
          >
            Lead Details
          </button>

          <span>/</span>

          <span>Edit</span>
        </div>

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

          <div className="flex items-center gap-3">

            <button
              type="button"
              onClick={() =>
                navigate(`/leads/${id}`)
              }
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
                Edit Lead
              </h1>

              <p className="mt-1 text-xs text-gray-400">
                Update lead information and details.
              </p>
            </div>

          </div>

          <div className="text-xs text-gray-400">
            Lead ID:
            <span className="ml-1 font-semibold text-gray-600">
              {id}
            </span>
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
                type="tel"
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

              <InputField
                label="Monthly Income"
                name="monthlyIncome"
                type="number"
                value={formData.monthlyIncome}
                onChange={handleChange}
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
                md:grid-cols-2
              "
            >

              <SelectField
                label="Loan Type"
                name="loanType"
                value={formData.loanType}
                onChange={handleChange}
                options={[
                  "Personal Loan",
                  "Business Loan",
                  "Home Loan",
                  "Car Loan",
                  "Education Loan",
                ]}
              />

              <InputField
                label="Loan Amount"
                name="loanAmount"
                type="number"
                value={formData.loanAmount}
                onChange={handleChange}
              />

            </div>

          </SectionCard>

          {/* =================================================
              ASSIGNMENT & STATUS
          ================================================= */}

          <SectionCard
            title="Assignment & Status"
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

              <SelectField
                label="Assigned Employee"
                name="assignedTo"
                value={formData.assignedTo}
                onChange={handleChange}
                options={[
                  "Amit Kumar",
                  "Rahul Verma",
                  "Priya Sharma",
                  "Neha Singh",
                ]}
              />

              <SelectField
                label="Lead Status"
                name="status"
                value={formData.status}
                onChange={handleChange}
                options={[
                  "New",
                  "Contacted",
                  "Qualified",
                  "Documents Pending",
                  "Approved",
                  "Rejected",
                  "Converted",
                ]}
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
                placeholder="Enter remarks..."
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
                  hover:border-gray-300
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
              onClick={() =>
                navigate(`/leads/${id}`)
              }
              disabled={loading}
              className="
                h-11
                w-full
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
                disabled:opacity-50
                sm:w-auto
              "
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className="
                inline-flex
                h-11
                w-full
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
                disabled:cursor-not-allowed
                disabled:opacity-60
                sm:w-auto
              "
            >
              <Save size={16} />

              {loading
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
          h-10
          w-full
          rounded-xl
          border
          border-gray-200
          bg-white
          px-3
          text-sm
          text-gray-700
          outline-none
          transition
          placeholder:text-gray-400
          hover:border-gray-300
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
      </label>

      <select
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        className="
          h-10
          w-full
          rounded-xl
          border
          border-gray-200
          bg-white
          px-3
          text-sm
          text-gray-700
          outline-none
          transition
          hover:border-gray-300
          focus:border-[#16A34A]
          focus:ring-2
          focus:ring-[#16A34A]/10
        "
      >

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