/* =========================================================
   LEAD CSV EXPORT
========================================================= */

export function exportLeadsToCSV(leads = []) {
  if (!leads.length) {
    alert("No leads available to export.");
    return;
  }

  const headers = [
    "id",
    "fullName",
    "phone",
    "email",
    "loanType",
    "loanAmount",
    "source",
    "status",
  ];

  const escapeCSV = (value) => {
    const text = String(value ?? "");

    if (
      text.includes(",") ||
      text.includes('"') ||
      text.includes("\n")
    ) {
      return `"${text.replace(/"/g, '""')}"`;
    }

    return text;
  };

  const rows = leads.map((lead) =>
    headers
      .map((header) => escapeCSV(lead[header]))
      .join(",")
  );

  const csvContent = [
    headers.join(","),
    ...rows,
  ].join("\n");

  const blob = new Blob(
    [csvContent],
    {
      type: "text/csv;charset=utf-8;",
    }
  );

  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");

  link.href = url;
  link.download = `finboat-leads-${new Date()
    .toISOString()
    .slice(0, 10)}.csv`;

  document.body.appendChild(link);

  link.click();

  document.body.removeChild(link);

  URL.revokeObjectURL(url);
}


/* =========================================================
   CSV PARSER
========================================================= */

function parseCSVLine(line) {
  const result = [];
  let current = "";
  let insideQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const char = line[i];

    if (char === '"') {
      if (
        insideQuotes &&
        line[i + 1] === '"'
      ) {
        current += '"';
        i++;
      } else {
        insideQuotes = !insideQuotes;
      }
    } else if (
      char === "," &&
      !insideQuotes
    ) {
      result.push(current.trim());
      current = "";
    } else {
      current += char;
    }
  }

  result.push(current.trim());

  return result;
}


/* =========================================================
   CSV IMPORT
========================================================= */

export function importLeadsFromCSV(file) {
  return new Promise((resolve, reject) => {
    if (!file) {
      reject(
        new Error("Please select a CSV file.")
      );
      return;
    }

    if (
      !file.name
        .toLowerCase()
        .endsWith(".csv")
    ) {
      reject(
        new Error(
          "Only CSV files are supported."
        )
      );
      return;
    }

    const reader = new FileReader();

    reader.onload = (event) => {
      try {
        const text = event.target.result;

        const lines = text
          .split(/\r?\n/)
          .filter((line) => line.trim());

        if (lines.length < 2) {
          reject(
            new Error(
              "CSV file does not contain any lead data."
            )
          );
          return;
        }

        const headers =
          parseCSVLine(lines[0]);

        const leads = [];

        for (
          let i = 1;
          i < lines.length;
          i++
        ) {
          const values =
            parseCSVLine(lines[i]);

          const row = {};

          headers.forEach(
            (header, index) => {
              row[header.trim()] =
                values[index] || "";
            }
          );

          if (
            !row.fullName &&
            !row.phone &&
            !row.email
          ) {
            continue;
          }

          leads.push({
            id:
              row.id ||
              `LD-${Date.now()}-${i}`,

            fullName:
              row.fullName || "",

            phone:
              row.phone || "",

            email:
              row.email || "",

            loanType:
              row.loanType || "",

            loanAmount:
              row.loanAmount || "",

            source:
              row.source || "Import",

            status:
              row.status || "New",
          });
        }

        resolve(leads);
      } catch (error) {
        reject(
          new Error(
            "Unable to read the CSV file."
          )
        );
      }
    };

    reader.onerror = () => {
      reject(
        new Error(
          "Failed to read the CSV file."
        )
      );
    };

    reader.readAsText(file);
  });
}