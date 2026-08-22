import { useRef, useState } from "react";

import {
  Download,
  FileSpreadsheet,
  FileUp,
  Upload,
  X,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

import { useLeads } from "../../context/LeadContext";

import {
  exportLeadsToExcel,
  exportLeadsToCSV,
  downloadLeadImportTemplate,
  readLeadFile,
  normalizeImportedLead,
  validateImportedLeads,
  validateLeadDuplicates,
} from "../../utils/leadImportExport";

export default function LeadImportExport({
  leads = [],
}) {
  const {
    addLead,
  } = useLeads();

  const fileInputRef =
    useRef(null);

  const [
    showImport,
    setShowImport,
  ] = useState(false);

  const [
    importedLeads,
    setImportedLeads,
  ] = useState([]);

  const [
    errors,
    setErrors,
  ] = useState([]);

  const [
    fileName,
    setFileName,
  ] = useState("");

  const [
    loading,
    setLoading,
  ] = useState(false);

  /* =====================================================
     OPEN FILE SELECTOR
  ===================================================== */

  const handleImportClick =
    () => {
      fileInputRef.current?.click();
    };

  /* =====================================================
     HANDLE FILE
  ===================================================== */

  const handleFileChange =
    async (event) => {
      const file =
        event.target.files?.[0];

      if (!file) {
        return;
      }

      setLoading(true);
      setErrors([]);
      setImportedLeads([]);
      setFileName(file.name);
      setShowImport(true);

      try {
        const rows =
          await readLeadFile(
            file
          );

        if (
          !rows ||
          rows.length === 0
        ) {
          setErrors([
            "The selected file does not contain any data.",
          ]);

          return;
        }

        const normalizedLeads =
          rows.map(
            (row, index) =>
              normalizeImportedLead(
                row,
                index
              )
          );

        const basicErrors =
          validateImportedLeads(
            normalizedLeads
          );

        const duplicateErrors =
          validateLeadDuplicates(
            normalizedLeads,
            leads
          );

        setErrors([
          ...basicErrors,
          ...duplicateErrors,
        ]);

        setImportedLeads(
          normalizedLeads
        );
      } catch (error) {
        setErrors([
          error.message ||
            "Unable to import file.",
        ]);
      } finally {
        setLoading(false);

        if (
          fileInputRef.current
        ) {
          fileInputRef.current.value =
            "";
        }
      }
    };

  /* =====================================================
     CONFIRM IMPORT
  ===================================================== */

  const handleConfirmImport =
    () => {
      if (
        importedLeads.length === 0
      ) {
        return;
      }

      if (
        errors.length > 0
      ) {
        return;
      }

      importedLeads.forEach(
        (lead) => {
          addLead(lead);
        }
      );

      const count =
        importedLeads.length;

      setImportedLeads([]);
      setErrors([]);
      setFileName("");
      setShowImport(false);

      alert(
        `${count} leads imported successfully.`
      );
    };

  /* =====================================================
     CLOSE MODAL
  ===================================================== */

  const closeImport =
    () => {
      setShowImport(false);
      setImportedLeads([]);
      setErrors([]);
      setFileName("");
    };

  /* =====================================================
     VALID COUNT
  ===================================================== */

  const validCount =
    errors.length === 0
      ? importedLeads.length
      : 0;

  return (
    <>
      {/* =================================================
          ACTION BUTTONS
      ================================================= */}

      <div
        className="
          flex
          flex-wrap
          gap-2
        "
      >
        {/* IMPORT */}

        <button
          type="button"
          onClick={
            handleImportClick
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
            text-sm
            font-semibold
            text-gray-700
            transition
            hover:border-[#16A34A]
            hover:text-[#16A34A]
          "
        >
          <Upload size={16} />

          Import
        </button>

        {/* TEMPLATE */}

        <button
          type="button"
          onClick={
            downloadLeadImportTemplate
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
            text-sm
            font-semibold
            text-gray-700
            transition
            hover:border-[#16A34A]
            hover:text-[#16A34A]
          "
        >
          <FileSpreadsheet
            size={16}
          />

          Template
        </button>

        {/* EXCEL */}

        <button
          type="button"
          onClick={() =>
            exportLeadsToExcel(
              leads
            )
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
            text-sm
            font-semibold
            text-gray-700
            transition
            hover:border-[#16A34A]
            hover:text-[#16A34A]
          "
        >
          <FileSpreadsheet
            size={16}
          />

          Export Excel
        </button>

        {/* CSV */}

        <button
          type="button"
          onClick={() =>
            exportLeadsToCSV(
              leads
            )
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
            text-sm
            font-semibold
            text-gray-700
            transition
            hover:border-[#16A34A]
            hover:text-[#16A34A]
          "
        >
          <Download size={16} />

          Export CSV
        </button>
      </div>

      {/* =================================================
          HIDDEN FILE INPUT
      ================================================= */}

      <input
        ref={fileInputRef}
        type="file"
        accept=".csv,.xlsx,.xls"
        onChange={
          handleFileChange
        }
        className="hidden"
      />

      {/* =================================================
          IMPORT MODAL
      ================================================= */}

      {showImport && (
        <div
          className="
            fixed
            inset-0
            z-50
            flex
            items-center
            justify-center
            bg-black/40
            px-4
            py-6
          "
        >
          <div
            className="
              flex
              max-h-[90vh]
              w-full
              max-w-5xl
              flex-col
              overflow-hidden
              rounded-2xl
              bg-white
              shadow-2xl
            "
          >
            {/* HEADER */}

            <div
              className="
                flex
                shrink-0
                items-center
                justify-between
                border-b
                border-gray-100
                px-5
                py-4
              "
            >
              <div
                className="
                  flex
                  items-center
                  gap-3
                "
              >
                <div
                  className="
                    flex
                    h-10
                    w-10
                    items-center
                    justify-center
                    rounded-xl
                    bg-[#F0FDF4]
                    text-[#16A34A]
                  "
                >
                  <FileUp
                    size={19}
                  />
                </div>

                <div>
                  <h2
                    className="
                      text-base
                      font-bold
                      text-gray-900
                    "
                  >
                    Import Leads
                  </h2>

                  <p
                    className="
                      mt-0.5
                      text-xs
                      text-gray-400
                    "
                  >
                    {fileName ||
                      "Review your import file"}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={
                  closeImport
                }
                className="
                  flex
                  h-8
                  w-8
                  items-center
                  justify-center
                  rounded-lg
                  text-gray-400
                  transition
                  hover:bg-gray-100
                  hover:text-gray-700
                "
              >
                <X size={18} />
              </button>
            </div>

            {/* BODY */}

            <div
              className="
                min-h-0
                flex-1
                overflow-y-auto
                p-5
              "
            >
              {loading ? (
                <div
                  className="
                    flex
                    min-h-[250px]
                    items-center
                    justify-center
                  "
                >
                  <div
                    className="
                      text-center
                    "
                  >
                    <div
                      className="
                        mx-auto
                        h-8
                        w-8
                        animate-spin
                        rounded-full
                        border-2
                        border-gray-200
                        border-t-[#16A34A]
                      "
                    />

                    <p
                      className="
                        mt-3
                        text-sm
                        font-semibold
                        text-gray-600
                      "
                    >
                      Reading file...
                    </p>
                  </div>
                </div>
              ) : (
                <>
                  {/* SUMMARY */}

                  <div
                    className="
                      mb-5
                      grid
                      grid-cols-1
                      gap-3
                      sm:grid-cols-3
                    "
                  >
                    <SummaryCard
                      label="Total Rows"
                      value={
                        importedLeads.length
                      }
                      icon={
                        <FileSpreadsheet
                          size={17}
                        />
                      }
                    />

                    <SummaryCard
                      label="Valid Rows"
                      value={
                        validCount
                      }
                      icon={
                        <CheckCircle2
                          size={17}
                        />
                      }
                    />

                    <SummaryCard
                      label="Errors"
                      value={
                        errors.length
                      }
                      icon={
                        <AlertCircle
                          size={17}
                        />
                      }
                    />
                  </div>

                  {/* ERROR BOX */}

                  {errors.length >
                    0 && (
                    <div
                      className="
                        mb-5
                        rounded-xl
                        border
                        border-red-100
                        bg-red-50
                        p-4
                      "
                    >
                      <div
                        className="
                          flex
                          items-center
                          gap-2
                          text-sm
                          font-bold
                          text-red-700
                        "
                      >
                        <AlertCircle
                          size={16}
                        />

                        Import Errors
                      </div>

                      <div
                        className="
                          mt-3
                          max-h-48
                          space-y-1.5
                          overflow-y-auto
                        "
                      >
                        {errors.map(
                          (
                            error,
                            index
                          ) => (
                            <p
                              key={
                                index
                              }
                              className="
                                text-xs
                                leading-5
                                text-red-600
                              "
                            >
                              {error}
                            </p>
                          )
                        )}
                      </div>
                    </div>
                  )}

                  {/* PREVIEW */}

                  {importedLeads.length >
                  0 ? (
                    <div
                      className="
                        overflow-hidden
                        rounded-xl
                        border
                        border-gray-200
                      "
                    >
                      <div
                        className="
                          overflow-x-auto
                        "
                      >
                        <table
                          className="
                            w-full
                            min-w-[900px]
                          "
                        >
                          <thead>
                            <tr
                              className="
                                border-b
                                border-gray-100
                                bg-gray-50
                              "
                            >
                              <th className="px-4 py-3 text-left text-[10px] font-bold uppercase tracking-wide text-gray-400">
                                Name
                              </th>

                              <th className="px-4 py-3 text-left text-[10px] font-bold uppercase tracking-wide text-gray-400">
                                Phone
                              </th>

                              <th className="px-4 py-3 text-left text-[10px] font-bold uppercase tracking-wide text-gray-400">
                                Email
                              </th>

                              <th className="px-4 py-3 text-left text-[10px] font-bold uppercase tracking-wide text-gray-400">
                                Loan
                              </th>

                              <th className="px-4 py-3 text-left text-[10px] font-bold uppercase tracking-wide text-gray-400">
                                Amount
                              </th>

                              <th className="px-4 py-3 text-left text-[10px] font-bold uppercase tracking-wide text-gray-400">
                                Source
                              </th>

                              <th className="px-4 py-3 text-left text-[10px] font-bold uppercase tracking-wide text-gray-400">
                                Status
                              </th>
                            </tr>
                          </thead>

                          <tbody>
                            {importedLeads
                              .slice(
                                0,
                                20
                              )
                              .map(
                                (
                                  lead,
                                  index
                                ) => (
                                  <tr
                                    key={`${lead.id}-${index}`}
                                    className="
                                      border-b
                                      border-gray-100
                                      last:border-0
                                      hover:bg-gray-50
                                    "
                                  >
                                    <td className="px-4 py-3 text-xs font-semibold text-gray-700">
                                      {lead.fullName ||
                                        "—"}
                                    </td>

                                    <td className="px-4 py-3 text-xs text-gray-600">
                                      {lead.phone ||
                                        "—"}
                                    </td>

                                    <td className="max-w-[180px] truncate px-4 py-3 text-xs text-gray-600">
                                      {lead.email ||
                                        "—"}
                                    </td>

                                    <td className="px-4 py-3 text-xs text-gray-600">
                                      {lead.loanType ||
                                        "—"}
                                    </td>

                                    <td className="px-4 py-3 text-xs text-gray-600">
                                      {lead.loanAmount ||
                                        "—"}
                                    </td>

                                    <td className="px-4 py-3 text-xs text-gray-600">
                                      {lead.source ||
                                        "—"}
                                    </td>

                                    <td className="px-4 py-3 text-xs font-semibold text-gray-600">
                                      {lead.status ||
                                        "New"}
                                    </td>
                                  </tr>
                                )
                              )}
                          </tbody>
                        </table>
                      </div>

                      {importedLeads.length >
                        20 && (
                        <div
                          className="
                            border-t
                            border-gray-100
                            bg-gray-50
                            px-4
                            py-3
                            text-xs
                            text-gray-500
                          "
                        >
                          Showing first 20
                          rows of{" "}
                          {
                            importedLeads.length
                          }
                        </div>
                      )}
                    </div>
                  ) : (
                    <div
                      className="
                        flex
                        min-h-[180px]
                        items-center
                        justify-center
                        rounded-xl
                        border
                        border-dashed
                        border-gray-200
                        text-center
                        text-sm
                        text-gray-400
                      "
                    >
                      No leads found in
                      the selected file.
                    </div>
                  )}
                </>
              )}
            </div>

            {/* FOOTER */}

            <div
              className="
                flex
                shrink-0
                flex-col-reverse
                gap-2
                border-t
                border-gray-100
                bg-gray-50
                px-5
                py-4
                sm:flex-row
                sm:justify-end
              "
            >
              <button
                type="button"
                onClick={
                  closeImport
                }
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
                  hover:bg-gray-50
                "
              >
                Cancel
              </button>

              <button
                type="button"
                disabled={
                  loading ||
                  importedLeads.length ===
                    0 ||
                  errors.length >
                    0
                }
                onClick={
                  handleConfirmImport
                }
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
                  disabled:cursor-not-allowed
                  disabled:opacity-50
                "
              >
                <Upload size={16} />

                Import{" "}
                {importedLeads.length >
                0
                  ? `${importedLeads.length} Leads`
                  : ""}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

/* =========================================================
   SUMMARY CARD
========================================================= */

function SummaryCard({
  label,
  value,
  icon,
}) {
  return (
    <div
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
        {icon}
      </div>

      <div>
        <p
          className="
            text-[10px]
            font-semibold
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
            text-base
            font-bold
            text-gray-800
          "
        >
          {value}
        </p>
      </div>
    </div>
  );
}