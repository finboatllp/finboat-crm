import {
  createContext,
  useContext,
  useState,
} from "react";

import initialLeads from "../data/leadData";

const LeadContext = createContext(null);

export function LeadProvider({ children }) {
  const [leads, setLeads] = useState(initialLeads);

  /* =====================================================
     GET LEAD BY ID
  ===================================================== */

  const getLeadById = (id) => {
    return leads.find(
      (lead) =>
        String(lead.id) === String(id)
    );
  };

  /* =====================================================
     UPDATE LEAD
  ===================================================== */

  const updateLead = (id, updatedData) => {
    setLeads((previousLeads) =>
      previousLeads.map((lead) =>
        String(lead.id) === String(id)
          ? {
              ...lead,
              ...updatedData,
            }
          : lead
      )
    );
  };

  /* =====================================================
     UPDATE LEAD DOCUMENTS
  ===================================================== */

  const updateLeadDocuments = (
    id,
    documents
  ) => {
    setLeads((previousLeads) =>
      previousLeads.map((lead) =>
        String(lead.id) === String(id)
          ? {
              ...lead,
              documents,
            }
          : lead
      )
    );
  };

  /* =====================================================
     ADD LEAD
  ===================================================== */

  const addLead = (newLead) => {
    const leadWithDefaults = {
      ...newLead,

      documents:
        newLead.documents || [],

      status:
        newLead.status || "New",

      createdDate:
        newLead.createdDate ||
        new Date().toLocaleDateString(
          "en-IN"
        ),
    };

    setLeads((previousLeads) => [
      ...previousLeads,
      leadWithDefaults,
    ]);
  };

  /* =====================================================
     DELETE LEAD
  ===================================================== */

  const deleteLead = (id) => {
    setLeads((previousLeads) =>
      previousLeads.filter(
        (lead) =>
          String(lead.id) !== String(id)
      )
    );
  };

  return (
    <LeadContext.Provider
      value={{
        leads,
        getLeadById,
        updateLead,
        updateLeadDocuments,
        addLead,
        deleteLead,
      }}
    >
      {children}
    </LeadContext.Provider>
  );
}

/* =====================================================
   CUSTOM HOOK
===================================================== */

export function useLeads() {
  const context = useContext(
    LeadContext
  );

  if (!context) {
    throw new Error(
      "useLeads must be used inside LeadProvider"
    );
  }

  return context;
}