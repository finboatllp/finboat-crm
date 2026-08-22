import { useMemo } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Edit3,
  User,
  Phone,
  Mail,
  MapPin,
  BriefcaseBusiness,
  IndianRupee,
  FileText,
  CalendarDays,
  CreditCard,
} from "lucide-react";

import { useCustomers } from "../../context/CustomerContext";

export default function CustomerDetails() {
  const navigate = useNavigate();
  const { id } = useParams();

  const { customers } = useCustomers();

  const customer = useMemo(() => {
    return customers.find(
      (item) => String(item.id) === String(id)
    );
  }, [customers, id]);

  /* =====================================================
     CUSTOMER NOT FOUND
  ===================================================== */

  if (!customer) {
    return (
      <div className="w-full min-w-0">
        <div className="flex min-h-[400px] flex-col items-center justify-center rounded-2xl border border-gray-200 bg-white px-5 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gray-100 text-gray-400">
            <User size={24} />
          </div>

          <h2 className="mt-4 text-lg font-bold text-gray-800">
            Customer not found
          </h2>

          <p className="mt-1 max-w-sm text-sm text-gray-500">
            The customer you are looking for does not
            exist or may have been deleted.
          </p>

          <button
            type="button"
            onClick={() => navigate("/customers")}
            className="
              mt-5
              inline-flex
              h-10
              items-center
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
            <ArrowLeft size={16} />
            Back to Customers
          </button>
        </div>
      </div>
    );
  }

  /* =====================================================
     HELPERS
  ===================================================== */

  const getInitials = (name) => {
    if (!name) return "CU";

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
  };

  const getStatusClass = (status) => {
    switch (
      String(status || "")
        .toLowerCase()
        .trim()
    ) {
      case "active":
        return "bg-green-50 text-green-700";

      case "inactive":
        return "bg-gray-100 text-gray-600";

      case "pending":
        return "bg-yellow-50 text-yellow-700";

      case "approved":
        return "bg-blue-50 text-blue-700";

      case "rejected":
        return "bg-red-50 text-red-700";

      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  const formatDate = (date) => {
    if (!date) return "—";

    try {
      return new Date(date).toLocaleDateString(
        "en-IN",
        {
          day: "2-digit",
          month: "short",
          year: "numeric",
        }
      );
    } catch {
      return date;
    }
  };

  /* =====================================================
     DATA FALLBACKS
  ===================================================== */

  const fullName =
    customer.fullName ||
    customer.name ||
    "Unnamed Customer";

  const phone =
    customer.phone ||
    customer.mobile ||
    "—";

  const email =
    customer.email ||
    "—";

  const customerId =
    customer.id ||
    "—";

  const status =
    customer.status ||
    "Active";

  const loanType =
    customer.loanType ||
    "—";

  const loanAmount =
    customer.loanAmount ||
    "—";

  const source =
    customer.source ||
    "—";

  const pan =
    customer.pan ||
    customer.panNumber ||
    "—";

  const aadhaar =
    customer.aadhaar ||
    customer.aadhaarNumber ||
    "—";

  const gender =
    customer.gender ||
    "—";

  const dateOfBirth =
    customer.dateOfBirth ||
    customer.dob ||
    "—";

  const occupation =
    customer.occupation ||
    customer.employmentType ||
    "—";

  const monthlyIncome =
    customer.monthlyIncome ||
    customer.income ||
    "—";

  const address =
    customer.address ||
    "—";

  const city =
    customer.city ||
    "—";

  const state =
    customer.state ||
    "—";

  const pincode =
    customer.pincode ||
    customer.pinCode ||
    "—";

  const createdAt =
    customer.createdAt ||
    customer.createdDate;

  const documents =
    Array.isArray(customer.documents)
      ? customer.documents
      : [];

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

          <div className="flex items-start gap-3">

            <button
              type="button"
              onClick={() =>
                navigate("/customers")
              }
              className="
                mt-0.5
                flex
                h-9
                w-9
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
              <ArrowLeft size={17} />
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
                Customer Details
              </h1>

              <p
                className="
                  mt-1
                  text-xs
                  text-gray-500
                  sm:text-sm
                "
              >
                View complete customer information.
              </p>
            </div>

          </div>

          <button
            type="button"
            onClick={() =>
              navigate(
                `/customers/${customer.id}/edit`
              )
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
            <Edit3 size={16} />
            Edit Customer
          </button>

        </div>

      </div>

      {/* =================================================
          PROFILE CARD
      ================================================= */}

      <div
        className="
          mb-5
          rounded-2xl
          border
          border-gray-200
          bg-white
          p-5
          sm:p-6
        "
      >

        <div
          className="
            flex
            flex-col
            gap-5
            sm:flex-row
            sm:items-center
            sm:justify-between
          "
        >

          <div className="flex items-center gap-4">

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

            <div className="min-w-0">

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
                    text-lg
                    font-bold
                    text-gray-900
                    sm:text-xl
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
                    text-[10px]
                    font-bold
                    ${getStatusClass(status)}
                  `}
                >
                  {status}
                </span>

              </div>

              <p className="mt-1 text-xs text-gray-400">
                Customer ID: {customerId}
              </p>

            </div>

          </div>

          <div className="grid grid-cols-2 gap-3 sm:flex sm:items-center">

            <InfoMini
              icon={<Phone size={14} />}
              label="Phone"
              value={phone}
            />

            <InfoMini
              icon={<Mail size={14} />}
              label="Email"
              value={email}
            />

          </div>

        </div>

      </div>

      {/* =================================================
          MAIN GRID
      ================================================= */}

      <div
        className="
          grid
          grid-cols-1
          gap-5
          xl:grid-cols-3
        "
      >

        {/* =================================================
            PERSONAL INFORMATION
        ================================================= */}

        <DetailCard
          title="Personal Information"
          icon={<User size={17} />}
        >

          <DetailItem
            label="Full Name"
            value={fullName}
          />

          <DetailItem
            label="Gender"
            value={gender}
          />

          <DetailItem
            label="Date of Birth"
            value={formatDate(dateOfBirth)}
          />

          <DetailItem
            label="PAN Number"
            value={pan}
          />

          <DetailItem
            label="Aadhaar Number"
            value={aadhaar}
          />

        </DetailCard>

        {/* =================================================
            CONTACT INFORMATION
        ================================================= */}

        <DetailCard
          title="Contact Information"
          icon={<Phone size={17} />}
        >

          <DetailItem
            label="Mobile Number"
            value={phone}
          />

          <DetailItem
            label="Email Address"
            value={email}
          />

          <DetailItem
            label="Address"
            value={address}
            full
          />

          <DetailItem
            label="City"
            value={city}
          />

          <DetailItem
            label="State"
            value={state}
          />

          <DetailItem
            label="Pincode"
            value={pincode}
          />

        </DetailCard>

        {/* =================================================
            EMPLOYMENT
        ================================================= */}

        <DetailCard
          title="Employment & Income"
          icon={<BriefcaseBusiness size={17} />}
        >

          <DetailItem
            label="Occupation"
            value={occupation}
          />

          <DetailItem
            label="Monthly Income"
            value={monthlyIncome}
          />

        </DetailCard>

        {/* =================================================
            LOAN INFORMATION
        ================================================= */}

        <DetailCard
          title="Loan Information"
          icon={<IndianRupee size={17} />}
        >

          <DetailItem
            label="Loan Type"
            value={loanType}
          />

          <DetailItem
            label="Loan Amount"
            value={loanAmount}
          />

          <DetailItem
            label="Lead Source"
            value={source}
          />

          <DetailItem
            label="Customer Since"
            value={formatDate(createdAt)}
          />

        </DetailCard>

        {/* =================================================
            ADDRESS
        ================================================= */}

        <DetailCard
          title="Address"
          icon={<MapPin size={17} />}
        >

          <div className="rounded-xl bg-gray-50 p-4">

            <p
              className="
                text-sm
                leading-6
                text-gray-600
              "
            >
              {address !== "—"
                ? address
                : "No address available."}
            </p>

            <div
              className="
                mt-3
                flex
                flex-wrap
                gap-2
              "
            >

              {city !== "—" && (
                <span
                  className="
                    rounded-lg
                    bg-white
                    px-2.5
                    py-1.5
                    text-xs
                    font-semibold
                    text-gray-600
                  "
                >
                  {city}
                </span>
              )}

              {state !== "—" && (
                <span
                  className="
                    rounded-lg
                    bg-white
                    px-2.5
                    py-1.5
                    text-xs
                    font-semibold
                    text-gray-600
                  "
                >
                  {state}
                </span>
              )}

              {pincode !== "—" && (
                <span
                  className="
                    rounded-lg
                    bg-white
                    px-2.5
                    py-1.5
                    text-xs
                    font-semibold
                    text-gray-600
                  "
                >
                  {pincode}
                </span>
              )}

            </div>

          </div>

        </DetailCard>

        {/* =================================================
            DOCUMENTS
        ================================================= */}

        <DetailCard
          title="Documents"
          icon={<FileText size={17} />}
        >

          {documents.length > 0 ? (

            <div className="space-y-2">

              {documents.map(
                (document, index) => {

                  const documentName =
                    typeof document === "string"
                      ? document
                      : document.name ||
                        document.fileName ||
                        `Document ${index + 1}`;

                  return (
                    <div
                      key={`${documentName}-${index}`}
                      className="
                        flex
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
                        <FileText size={16} />
                      </div>

                      <p
                        className="
                          min-w-0
                          flex-1
                          truncate
                          text-xs
                          font-semibold
                          text-gray-700
                        "
                      >
                        {documentName}
                      </p>

                    </div>
                  );
                }
              )}

            </div>

          ) : (

            <div
              className="
                flex
                min-h-[120px]
                flex-col
                items-center
                justify-center
                rounded-xl
                bg-gray-50
                px-4
                text-center
              "
            >
              <FileText
                size={22}
                className="text-gray-300"
              />

              <p className="mt-2 text-xs text-gray-400">
                No documents uploaded.
              </p>
            </div>

          )}

        </DetailCard>

      </div>

      {/* =================================================
          FOOTER META
      ================================================= */}

      <div
        className="
          mt-5
          flex
          flex-col
          gap-3
          rounded-2xl
          border
          border-gray-200
          bg-white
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
            gap-2
            text-xs
            text-gray-400
          "
        >
          <CalendarDays size={14} />

          <span>
            Created: {formatDate(createdAt)}
          </span>
        </div>

        <button
          type="button"
          onClick={() =>
            navigate("/customers")
          }
          className="
            inline-flex
            h-9
            items-center
            justify-center
            gap-2
            rounded-lg
            border
            border-gray-200
            bg-white
            px-4
            text-xs
            font-semibold
            text-gray-600
            transition
            hover:bg-gray-50
          "
        >
          <ArrowLeft size={14} />
          Back to Customers
        </button>

      </div>

    </div>
  );
}

/* =========================================================
   DETAIL CARD
========================================================= */

function DetailCard({
  title,
  icon,
  children,
}) {
  return (
    <div
      className="
        rounded-2xl
        border
        border-gray-200
        bg-white
        p-5
      "
    >

      <div
        className="
          mb-5
          flex
          items-center
          gap-2.5
          border-b
          border-gray-100
          pb-4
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

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {children}
      </div>

    </div>
  );
}

/* =========================================================
   DETAIL ITEM
========================================================= */

function DetailItem({
  label,
  value,
  full = false,
}) {
  return (
    <div
      className={`
        min-w-0
        ${full ? "sm:col-span-2" : ""}
      `}
    >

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
          mt-1.5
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

/* =========================================================
   MINI INFO
========================================================= */

function InfoMini({
  icon,
  label,
  value,
}) {
  return (
    <div
      className="
        min-w-0
        rounded-xl
        bg-gray-50
        px-3
        py-2
      "
    >

      <div
        className="
          flex
          items-center
          gap-1.5
          text-gray-400
        "
      >
        {icon}

        <span
          className="
            text-[10px]
            font-semibold
            uppercase
            tracking-wide
          "
        >
          {label}
        </span>
      </div>

      <p
        className="
          mt-1
          max-w-[180px]
          truncate
          text-xs
          font-semibold
          text-gray-700
        "
      >
        {value || "—"}
      </p>

    </div>
  );
}