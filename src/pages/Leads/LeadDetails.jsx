import { useState } from "react";

import {
  ArrowLeft,
  CalendarDays,
  Clock3,
  Edit3,
  FileText,
  Mail,
  MapPin,
  Phone,
  UserRound,
  
  Wallet,
} from "lucide-react";
import { Upload, Trash2, Eye, Download } from "lucide-react";

import { useNavigate, useParams } from "react-router-dom";

import DocumentCard from "../../components/common/DocumentCard";
import DocumentUploadCard from "../../components/common/DocumentUploadCard";
import ActivityTimeline from "../../components/common/ActivityTimeline";
import FollowUpModal from "../../components/common/FollowUpModal";
import NoteModal from "../../components/common/NoteModal";
import ContactActions from "../../components/common/ContactActions";
import StatusDropdown from "../../components/common/StatusDropdown";

// import leads from "../../data/leadData";
import { useLeads } from "../../context/LeadContext";


export default function LeadDetails() {
  const navigate = useNavigate();
  const { id } = useParams();

  /* =====================================================
     FIND LEAD
  ===================================================== */
const { getLeadById, updateLead,updateLeadDocuments,} = useLeads();

const lead = getLeadById(id);

 const documents = lead.documents || [];
  /* =====================================================
     STATES
  ===================================================== */

  const [leadStatus, setLeadStatus] = useState(
    lead?.status || "New"
  );
  
  const [followUpOpen, setFollowUpOpen] =
    useState(false);

  const [followUpLoading, setFollowUpLoading] =
    useState(false);

  const [noteOpen, setNoteOpen] =
    useState(false);

  const [noteLoading, setNoteLoading] =
    useState(false);

  /* =====================================================
     ACTIVITIES
  ===================================================== */

  const [activities, setActivities] = useState([
    {
      id: 1,
      type: "status",
      title: "Lead Qualified",
      description:
        "Lead status changed from Contacted to Qualified.",
      date: "20 Aug 2026 • 10:30 AM",
      user: "Amit Kumar",
    },

    {
      id: 2,
      type: "call",
      title: "Call Completed",
      description:
        "Customer was contacted regarding personal loan eligibility.",
      date: "19 Aug 2026 • 02:15 PM",
      user: "Amit Kumar",
    },

    {
      id: 3,
      type: "followup",
      title: "Follow-up Scheduled",
      description:
        "Follow-up scheduled for 20 Aug 2026.",
      date: "19 Aug 2026 • 11:00 AM",
      user: "Amit Kumar",
    },

    {
      id: 4,
      type: "created",
      title: "Lead Created",
      description:
        "Lead was created from website.",
      date: "18 Aug 2026 • 11:20 AM",
      user: "System",
    },
  ]);

  /* =====================================================
     LEAD NOT FOUND
  ===================================================== */

  if (!lead) {
    return (
      <div className="flex min-h-[400px] w-full items-center justify-center px-4">
        <div className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-6 text-center shadow-sm">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-500">
            <UserRound size={22} />
          </div>

          <h2 className="mt-4 text-xl font-bold text-gray-900">
            Lead Not Found
          </h2>

          <p className="mt-2 text-sm leading-6 text-gray-500">
            The lead you are looking for does not exist
            or may have been removed.
          </p>

          <button
            type="button"
            onClick={() => navigate("/leads")}
            className="
              mt-5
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
            <ArrowLeft size={16} />
            Back to Leads
          </button>
        </div>
      </div>
    );
  }

  /* =====================================================
     BACK TO LEADS
  ===================================================== */

  const handleBack = () => {
    navigate("/leads");
  };

  /* =====================================================
     EDIT LEAD
  ===================================================== */

  const handleEdit = () => {
    navigate(`/leads/${id}/edit`);
  };

  /* =====================================================
     STATUS CHANGE
  ===================================================== */
   const handleStatusChange = (newStatus) => {
  const oldStatus = leadStatus;

  setLeadStatus(newStatus);

  updateLead(id, {
    status: newStatus,
  });

  const newActivity = {
    id: Date.now(),
    type: "status",
    title: "Lead Status Updated",
    description:
      `Status changed from ${oldStatus} to ${newStatus}.`,
    date: new Date().toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }),
    user: "Amit Kumar",
  };

  setActivities((previousActivities) => [
    newActivity,
    ...previousActivities,
  ]);
};
 
  /* =====================================================
     SAVE FOLLOW UP
  ===================================================== */

  const handleSaveFollowUp = (followUpData) => {
    console.log(
      "Follow-up Data:",
      followUpData
    );

    setFollowUpLoading(true);

    setTimeout(() => {
      const formattedDate = new Date(
        `${followUpData.date}T${followUpData.time}`
      );

      const displayDate =
        formattedDate.toLocaleString(
          "en-IN",
          {
            day: "2-digit",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
          }
        );

      const newActivity = {
        id: Date.now(),

        type: "followup",

        title: "Follow-up Scheduled",

        description:
          `${followUpData.type} follow-up scheduled. ` +
          `${followUpData.notes || ""}`,

        date: displayDate,

        user: "Amit Kumar",
      };

      setActivities((previousActivities) => [
        newActivity,
        ...previousActivities,
      ]);

      setFollowUpLoading(false);
      setFollowUpOpen(false);
    }, 700);
  };

  /* =====================================================
     SAVE NOTE
  ===================================================== */

  const handleSaveNote = (noteData) => {
    console.log(
      "Note Data:",
      noteData
    );

    setNoteLoading(true);

    setTimeout(() => {
      const newActivity = {
        id: Date.now(),

        type: "note",

        title:
          noteData.title || "New Note",

        description:
          noteData.note || "",

        date: new Date().toLocaleString(
          "en-IN",
          {
            day: "2-digit",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
          }
        ),

        user: "Amit Kumar",
      };

      setActivities((previousActivities) => [
        newActivity,
        ...previousActivities,
      ]);

      setNoteLoading(false);
      setNoteOpen(false);
    }, 700);
  };

  /* =====================================================
     VIEW DOCUMENT
  ===================================================== */

  const handleViewDocument = (document) => {
  if (!document?.file) return;

  const url = URL.createObjectURL(document.file);

  window.open(url, "_blank");

  setTimeout(() => {
    URL.revokeObjectURL(url);
  }, 5000);
};
  /* =====================================================
     DOWNLOAD DOCUMENT
  ===================================================== */

 const handleDownloadDocument = (document) => {
  if (!document?.file) return;

  const url = URL.createObjectURL(document.file);

  const link = window.document.createElement("a");

  link.href = url;
  link.download = document.name;

  window.document.body.appendChild(link);

  link.click();

  link.remove();

  URL.revokeObjectURL(url);
};

  /* =====================================================
     UPLOAD DOCUMENT
  ===================================================== */
const handleRemoveDocument = (
  documentId
) => {
  const updatedDocuments =
    documents.filter(
      (document) =>
        document.id !== documentId
    );

  updateLeadDocuments(
    id,
    updatedDocuments
  );
};
  



 const handleUploadDocument = (
  documentType,
  file
) => {
  if (!file) return;

  const newDocument = {
    id: Date.now(),
    type: documentType,
    name: file.name,
    size: file.size,
    file,
    status: "uploaded",
    uploadedAt:
      new Date().toLocaleString(
        "en-IN"
      ),
  };

  const updatedDocuments = [
    ...documents.filter(
      (document)=>
        document.type !== documentType
    ),
    newDocument,
  ];

  updateLeadDocuments(
    id,
    updatedDocuments
  );
};

  return (
    <div className="w-full min-w-0">

      {/* =================================================
          PAGE HEADER
      ================================================= */}

      <div className="mb-5">

        {/* BREADCRUMB */}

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
            className="
              transition
              hover:text-[#16A34A]
            "
          >
            Leads
          </button>

          <span>/</span>

          <span>
            Lead Details
          </span>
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

          <div
            className="
              flex
              min-w-0
              items-start
              gap-3
            "
          >

            {/* BACK */}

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

            {/* AVATAR */}

            <div
              className="
                hidden
                h-12
                w-12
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
              {getInitials(
                lead.fullName
              )}
            </div>

            {/* NAME */}

            <div className="min-w-0">

              <div
                className="
                  flex
                  flex-wrap
                  items-center
                  gap-2
                "
              >
                <h1
                  className="
                    max-w-full
                    truncate
                    text-xl
                    font-bold
                    text-gray-900
                    sm:text-2xl
                  "
                >
                  {lead.fullName}
                </h1>

                <StatusDropdown
                  value={leadStatus}
                  onChange={
                    handleStatusChange
                  }
                />
              </div>

              <div
                className="
                  mt-1
                  flex
                  flex-wrap
                  items-center
                  gap-x-3
                  gap-y-1
                  text-xs
                  text-gray-400
                  sm:text-sm
                "
              >
                <span>
                  {lead.id}
                </span>

                <span className="hidden sm:inline">
                  •
                </span>

                <span>
                  {lead.loanType}
                </span>
              </div>

            </div>

          </div>

          {/* EDIT */}

          <button
            type="button"
            onClick={handleEdit}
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

            Edit Lead
          </button>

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
            MAIN CONTENT
        ================================================= */}

        <div
          className="
            min-w-0
            space-y-5
            xl:col-span-2
          "
        >

          {/* =================================================
              LEAD INFORMATION
          ================================================= */}

          <SectionCard
            title="Lead Information"
            icon={UserRound}
          >
            <div
              className="
                grid
                grid-cols-1
                gap-x-8
                gap-y-5
                sm:grid-cols-2
              "
            >

              <InfoItem
                label="Full Name"
                value={
                  lead.fullName
                }
              />

              <InfoItem
                label="Mobile Number"
                value={lead.phone}
                icon={Phone}
              />

              <InfoItem
                label="Email Address"
                value={lead.email}
                icon={Mail}
              />

              <InfoItem
                label="Lead Source"
                value={lead.source}
              />

              <InfoItem
                label="City"
                value={lead.city}
                icon={MapPin}
              />

              <InfoItem
                label="Occupation"
                value={
                  lead.occupation
                }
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
                sm:grid-cols-3
              "
            >

              <MetricBox
                label="Loan Type"
                value={
                  lead.loanType
                }
              />

              <MetricBox
                label="Loan Amount"
                value={
                  lead.loanAmount
                }
                highlight
              />

              <MetricBox
                label="Monthly Income"
                value={
                  lead.monthlyIncome
                }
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
            <div
              className="
                rounded-xl
                bg-gray-50
                p-4
              "
            >
              <p
                className="
                  break-words
                  text-sm
                  leading-6
                  text-gray-600
                "
              >
                {lead.remarks ||
                  "No remarks added."}
              </p>
            </div>
          </SectionCard>

          {/* =================================================
              DOCUMENTS
          ================================================= */}

        <SectionCard
  title="Documents"
  icon={FileText}
>
  <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">

    <DocumentUploadCard
      title="PAN Card"
      description="Customer PAN card"
      documentType="PAN Card"
      documents={documents}
      onUpload={handleUploadDocument}
      onView={handleViewDocument}
      onDownload={handleDownloadDocument}
      onRemove={handleRemoveDocument}
    />

    <DocumentUploadCard
      title="Aadhaar Card"
      description="Customer identity proof"
      documentType="Aadhaar Card"
      documents={documents}
      onUpload={handleUploadDocument}
      onView={handleViewDocument}
      onDownload={handleDownloadDocument}
      onRemove={handleRemoveDocument}
    />

    <DocumentUploadCard
      title="Bank Statement"
      description="Last 6 months bank statement"
      documentType="Bank Statement"
      documents={documents}
      onUpload={handleUploadDocument}
      onView={handleViewDocument}
      onDownload={handleDownloadDocument}
      onRemove={handleRemoveDocument}
    />

    <DocumentUploadCard
      title="Salary Slip"
      description="Latest salary slip"
      documentType="Salary Slip"
      documents={documents}
      onUpload={handleUploadDocument}
      onView={handleViewDocument}
      onDownload={handleDownloadDocument}
      onRemove={handleRemoveDocument}
    />

  </div>
</SectionCard>

          {/* =================================================
              ACTIVITY & FOLLOW-UP
          ================================================= */}

          <SectionCard
            title="Activity & Follow-up"
            icon={Clock3}
          >

            {/* ACTION BUTTONS */}

            <div
              className="
                mb-5
                grid
                grid-cols-1
                gap-2
                sm:grid-cols-3
              "
            >

              {/* FOLLOW-UP */}

              <button
                type="button"
                onClick={() =>
                  setFollowUpOpen(true)
                }
                className="
                  inline-flex
                  h-10
                  items-center
                  justify-center
                  gap-2
                  rounded-xl
                  bg-[#16A34A]
                  px-4
                  text-xs
                  font-semibold
                  text-white
                  transition
                  hover:bg-[#15803D]
                "
              >
                <CalendarDays
                  size={15}
                />

                Add Follow-up
              </button>

              {/* NOTE */}

              <button
                type="button"
                onClick={() =>
                  setNoteOpen(true)
                }
                className="
                  inline-flex
                  h-10
                  items-center
                  justify-center
                  gap-2
                  rounded-xl
                  border
                  border-gray-200
                  bg-white
                  px-4
                  text-xs
                  font-semibold
                  text-gray-600
                  transition
                  hover:border-[#16A34A]
                  hover:text-[#16A34A]
                "
              >
                <FileText
                  size={15}
                />

                Add Note
              </button>

              {/* CALL */}

              <button
                type="button"
                onClick={() => {
                  window.location.href =
                    `tel:${lead.phone}`;
                }}
                className="
                  inline-flex
                  h-10
                  items-center
                  justify-center
                  gap-2
                  rounded-xl
                  border
                  border-gray-200
                  bg-white
                  px-4
                  text-xs
                  font-semibold
                  text-gray-600
                  transition
                  hover:border-[#16A34A]
                  hover:text-[#16A34A]
                "
              >
                <Phone size={15} />

                Call Lead
              </button>

            </div>

            {/* TIMELINE */}

            <ActivityTimeline
              activities={activities}
            />

          </SectionCard>

        </div>

        {/* =================================================
            RIGHT SIDEBAR
        ================================================= */}

        <div
          className="
            min-w-0
            space-y-5
          "
        >

          {/* ASSIGNMENT */}

          <SectionCard
            title="Assignment"
            icon={UserRound}
          >
            <div className="space-y-4">

              <InfoItem
                label="Assigned To"
                value={
                  lead.assignedTo
                }
              />

              <InfoItem
                label="Branch"
                value={
                  lead.branch
                }
              />

            </div>
          </SectionCard>

          {/* FOLLOW-UP */}

          <SectionCard
            title="Follow-up"
            icon={CalendarDays}
          >
            <div className="space-y-4">

              <InfoItem
                label="Next Follow-up"
                value={
                  lead.followUpDate
                }
                icon={CalendarDays}
              />

              <InfoItem
                label="Created Date"
                value={
                  lead.createdDate
                }
                icon={Clock3}
              />

            </div>
          </SectionCard>

          {/* QUICK CONTACT */}

          <div
            className="
              rounded-2xl
              border
              border-gray-200
              bg-white
              p-5
            "
          >
            <h2
              className="
                text-sm
                font-bold
                text-gray-900
              "
            >
              Quick Contact
            </h2>

            <p
              className="
                mt-1
                text-xs
                text-gray-400
              "
            >
              Contact this lead directly.
            </p>

            <div className="mt-4">
              <ContactActions
                phone={lead.phone}
                whatsapp={lead.phone}
                email={lead.email}
              />
            </div>
          </div>

        </div>
      </div>

      {/* =================================================
          FOLLOW-UP MODAL
      ================================================= */}

      <FollowUpModal
        open={followUpOpen}
        onClose={() => {
          if (!followUpLoading) {
            setFollowUpOpen(false);
          }
        }}
        loading={followUpLoading}
        onSave={handleSaveFollowUp}
      />

      {/* =================================================
          NOTE MODAL
      ================================================= */}

      <NoteModal
        open={noteOpen}
        onClose={() => {
          if (!noteLoading) {
            setNoteOpen(false);
          }
        }}
        loading={noteLoading}
        onSave={handleSaveNote}
      />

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
   INFO ITEM
========================================================= */

function InfoItem({
  label,
  value,
  icon: Icon,
}) {
  return (
    <div className="min-w-0">

      <p
        className="
          text-[11px]
          font-semibold
          uppercase
          tracking-wide
          text-gray-400
        "
      >
        {label}
      </p>

      <div
        className="
          mt-1.5
          flex
          min-w-0
          items-center
          gap-2
        "
      >

        {Icon && (
          <Icon
            size={15}
            className="
              shrink-0
              text-gray-400
            "
          />
        )}

        <p
          className="
            min-w-0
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
   METRIC BOX
========================================================= */

function MetricBox({
  label,
  value,
  highlight = false,
}) {
  return (
    <div
      className={`
        rounded-xl
        border
        p-4
        ${
          highlight
            ? "border-[#BBF7D0] bg-[#F0FDF4]"
            : "border-gray-100 bg-gray-50"
        }
      `}
    >

      <p
        className="
          text-[11px]
          font-semibold
          uppercase
          tracking-wide
          text-gray-400
        "
      >
        {label}
      </p>

      <p
        className={`
          mt-2
          break-words
          text-sm
          font-bold
          ${
            highlight
              ? "text-[#15803D]"
              : "text-gray-800"
          }
        `}
      >
        {value || "—"}
      </p>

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