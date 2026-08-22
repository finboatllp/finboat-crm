import * as XLSX from "xlsx";

/* =========================================================
   EXPORT LEADS TO EXCEL
========================================================= */

export function exportLeadsToExcel(
  leads,
  fileName = "finboat-leads.xlsx"
) {
  if (!leads || leads.length === 0) {
    alert("No leads available to export.");
    return;
  }

  const exportData = leads.map((lead) => ({
    "Lead ID": lead.id || "",
    "Full Name": lead.fullName || "",
    Phone: lead.phone || "",
    Email: lead.email || "",
    "Loan Type": lead.loanType || "",
    "Loan Amount": lead.loanAmount || "",
    Source: lead.source || "",
    Status: lead.status || "",
    "Created At": lead.createdAt || "",
  }));

  const worksheet =
    XLSX.utils.json_to_sheet(exportData);

  const workbook =
    XLSX.utils.book_new();

  XLSX.utils.book_append_sheet(
    workbook,
    worksheet,
    "Leads"
  );

  XLSX.writeFile(
    workbook,
    fileName
  );
}

/* =========================================================
   EXPORT LEADS TO CSV
========================================================= */

export function exportLeadsToCSV(
  leads,
  fileName = "finboat-leads.csv"
) {
  if (!leads || leads.length === 0) {
    alert("No leads available to export.");
    return;
  }

  const exportData = leads.map((lead) => ({
    "Lead ID": lead.id || "",
    "Full Name": lead.fullName || "",
    Phone: lead.phone || "",
    Email: lead.email || "",
    "Loan Type": lead.loanType || "",
    "Loan Amount": lead.loanAmount || "",
    Source: lead.source || "",
    Status: lead.status || "",
    "Created At": lead.createdAt || "",
  }));

  const worksheet =
    XLSX.utils.json_to_sheet(
      exportData
    );

  const csv =
    XLSX.utils.sheet_to_csv(
      worksheet
    );

  const blob = new Blob(
    [csv],
    {
      type: "text/csv;charset=utf-8;",
    }
  );

  const url =
    URL.createObjectURL(blob);

  const link =
    document.createElement("a");

  link.href = url;
  link.download = fileName;

  document.body.appendChild(link);

  link.click();

  document.body.removeChild(link);

  URL.revokeObjectURL(url);
}

/* =========================================================
   DOWNLOAD IMPORT TEMPLATE
========================================================= */

export function downloadLeadImportTemplate() {
  const templateData = [
    {
      "Lead ID": "",
      "Full Name": "Rahul Sharma",
      Phone: "9876543210",
      Email: "rahul@gmail.com",
      "Loan Type": "Personal Loan",
      "Loan Amount": "500000",
      Source: "Website",
      Status: "New",
    },
    {
      "Lead ID": "",
      "Full Name": "Amit Kumar",
      Phone: "9876500000",
      Email: "amit@gmail.com",
      "Loan Type": "Home Loan",
      "Loan Amount": "2500000",
      Source: "Facebook",
      Status: "Contacted",
    },
  ];

  const worksheet =
    XLSX.utils.json_to_sheet(
      templateData
    );

  const workbook =
    XLSX.utils.book_new();

  XLSX.utils.book_append_sheet(
    workbook,
    worksheet,
    "Lead Import Template"
  );

  XLSX.writeFile(
    workbook,
    "finboat-lead-import-template.xlsx"
  );
}

/* =========================================================
   READ IMPORT FILE
========================================================= */

export function readLeadFile(file) {
  return new Promise(
    (resolve, reject) => {
      if (!file) {
        reject(
          new Error(
            "No file selected."
          )
        );
        return;
      }

      const allowedTypes = [
        ".csv",
        ".xlsx",
        ".xls",
      ];

      const fileName =
        file.name.toLowerCase();

      const isValidFile =
        allowedTypes.some((extension) =>
          fileName.endsWith(extension)
        );

      if (!isValidFile) {
        reject(
          new Error(
            "Please upload CSV, XLSX or XLS file."
          )
        );

        return;
      }

      const reader =
        new FileReader();

      reader.onload = (event) => {
        try {
          const data =
            event.target.result;

          const workbook =
            XLSX.read(data, {
              type: "array",
            });

          if (
            !workbook.SheetNames.length
          ) {
            reject(
              new Error(
                "No worksheet found."
              )
            );

            return;
          }

          const firstSheet =
            workbook.SheetNames[0];

          const worksheet =
            workbook.Sheets[
              firstSheet
            ];

          const rows =
            XLSX.utils.sheet_to_json(
              worksheet,
              {
                defval: "",
              }
            );

          resolve(rows);
        } catch (error) {
          reject(
            new Error(
              "Unable to read the selected file."
            )
          );
        }
      };

      reader.onerror = () => {
        reject(
          new Error(
            "Unable to read file."
          )
        );
      };

      reader.readAsArrayBuffer(file);
    }
  );
}

/* =========================================================
   NORMALIZE IMPORTED LEAD
========================================================= */

export function normalizeImportedLead(
  row,
  index
) {
  const generatedId =
    `LD-${Date.now()}-${index + 1}`;

  return {
    id:
      String(
        row["Lead ID"] ||
          row.id ||
          ""
      ).trim() ||
      generatedId,

    fullName:
      String(
        row["Full Name"] ||
          row.fullName ||
          row.Name ||
          ""
      ).trim(),

    phone:
      String(
        row.Phone ||
          row.phone ||
          ""
      ).trim(),

    email:
      String(
        row.Email ||
          row.email ||
          ""
      ).trim()
      .toLowerCase(),

    loanType:
      String(
        row["Loan Type"] ||
          row.loanType ||
          ""
      ).trim(),

    loanAmount:
      String(
        row["Loan Amount"] ||
          row.loanAmount ||
          ""
      ).trim(),

    source:
      String(
        row.Source ||
          row.source ||
          ""
      ).trim(),

    status:
      String(
        row.Status ||
          row.status ||
          "New"
      ).trim() || "New",

    createdAt:
      row["Created At"] ||
      row.createdAt ||
      new Date().toISOString(),
  };
}

/* =========================================================
   VALIDATE BASIC LEAD DATA
========================================================= */

export function validateImportedLeads(
  leads
) {
  const errors = [];

  leads.forEach(
    (lead, index) => {
      const rowNumber =
        index + 2;

      if (!lead.fullName) {
        errors.push(
          `Row ${rowNumber}: Full Name is required.`
        );
      }

      if (!lead.phone) {
        errors.push(
          `Row ${rowNumber}: Phone is required.`
        );
      }

      if (
        lead.email &&
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
          lead.email
        )
      ) {
        errors.push(
          `Row ${rowNumber}: Invalid email address.`
        );
      }

      if (!lead.loanType) {
        errors.push(
          `Row ${rowNumber}: Loan Type is required.`
        );
      }

      if (!lead.source) {
        errors.push(
          `Row ${rowNumber}: Source is required.`
        );
      }
    }
  );

  return errors;
}

/* =========================================================
   CHECK DUPLICATES
========================================================= */

export function validateLeadDuplicates(
  importedLeads,
  existingLeads = []
) {
  const errors = [];

  const existingIds =
    new Set(
      existingLeads
        .map((lead) =>
          String(
            lead.id || ""
          )
            .trim()
            .toLowerCase()
        )
        .filter(Boolean)
    );

  const existingPhones =
    new Set(
      existingLeads
        .map((lead) =>
          String(
            lead.phone || ""
          )
            .replace(/\D/g, "")
        )
        .filter(Boolean)
    );

  const existingEmails =
    new Set(
      existingLeads
        .map((lead) =>
          String(
            lead.email || ""
          )
            .trim()
            .toLowerCase()
        )
        .filter(Boolean)
    );

  const importedIds =
    new Set();

  const importedPhones =
    new Set();

  const importedEmails =
    new Set();

  importedLeads.forEach(
    (lead, index) => {
      const rowNumber =
        index + 2;

      const id =
        String(
          lead.id || ""
        )
          .trim()
          .toLowerCase();

      const phone =
        String(
          lead.phone || ""
        ).replace(
          /\D/g,
          ""
        );

      const email =
        String(
          lead.email || ""
        )
          .trim()
          .toLowerCase();

      /* EXISTING ID */

      if (
        id &&
        existingIds.has(id)
      ) {
        errors.push(
          `Row ${rowNumber}: Lead ID "${lead.id}" already exists.`
        );
      }

      /* DUPLICATE ID IN FILE */

      if (
        id &&
        importedIds.has(id)
      ) {
        errors.push(
          `Row ${rowNumber}: Duplicate Lead ID "${lead.id}" in import file.`
        );
      }

      if (id) {
        importedIds.add(id);
      }

      /* EXISTING PHONE */

      if (
        phone &&
        existingPhones.has(phone)
      ) {
        errors.push(
          `Row ${rowNumber}: Phone "${lead.phone}" already exists.`
        );
      }

      /* DUPLICATE PHONE IN FILE */

      if (
        phone &&
        importedPhones.has(phone)
      ) {
        errors.push(
          `Row ${rowNumber}: Duplicate phone "${lead.phone}" in import file.`
        );
      }

      if (phone) {
        importedPhones.add(
          phone
        );
      }

      /* EXISTING EMAIL */

      if (
        email &&
        existingEmails.has(email)
      ) {
        errors.push(
          `Row ${rowNumber}: Email "${lead.email}" already exists.`
        );
      }

      /* DUPLICATE EMAIL IN FILE */

      if (
        email &&
        importedEmails.has(email)
      ) {
        errors.push(
          `Row ${rowNumber}: Duplicate email "${lead.email}" in import file.`
        );
      }

      if (email) {
        importedEmails.add(
          email
        );
      }
    }
  );

  return errors;
}