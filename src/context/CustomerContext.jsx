
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

const CustomerContext = createContext(null);

const STORAGE_KEY = "finboat_customers";

const initialCustomers = [
  {
    id: "CUS-1001",
    fullName: "Rahul Sharma",
    phone: "9876543210",
    email: "rahul@example.com",
    dateOfBirth: "1992-05-15",
    gender: "Male",
    panNumber: "ABCDE1234F",
    aadhaarNumber: "XXXX-XXXX-1234",
    employmentType: "Salaried",
    companyName: "ABC Technologies Pvt Ltd",
    monthlyIncome: "75000",
    address: "Delhi",
    city: "New Delhi",
    state: "Delhi",
    pincode: "110001",
    loanType: "Personal Loan",
    loanAmount: "₹5,00,000",
    loanStatus: "Active",
    source: "Website",
    assignedTo: "Admin",
    status: "Active",
    notes: "",
    documents: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "CUS-1002",
    fullName: "Priya Verma",
    phone: "9876543211",
    email: "priya@example.com",
    dateOfBirth: "1990-08-22",
    gender: "Female",
    panNumber: "FGHIJ5678K",
    aadhaarNumber: "XXXX-XXXX-5678",
    employmentType: "Self Employed",
    companyName: "Priya Enterprises",
    monthlyIncome: "95000",
    address: "Noida",
    city: "Noida",
    state: "Uttar Pradesh",
    pincode: "201301",
    loanType: "Home Loan",
    loanAmount: "₹25,00,000",
    loanStatus: "Under Review",
    source: "Referral",
    assignedTo: "Manager",
    status: "Active",
    notes: "",
    documents: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

/* =========================================================
   NORMALIZE CUSTOMER
========================================================= */

function normalizeCustomer(customer = {}) {
  return {
    id: customer.id || `CUS-${Date.now()}`,
    fullName: customer.fullName || "",
    phone: customer.phone || "",
    email: customer.email || "",
    dateOfBirth: customer.dateOfBirth || "",
    gender: customer.gender || "",
    panNumber: customer.panNumber || "",
    aadhaarNumber: customer.aadhaarNumber || "",
    employmentType: customer.employmentType || "",
    companyName: customer.companyName || "",
    monthlyIncome: customer.monthlyIncome || "",
    address: customer.address || "",
    city: customer.city || "",
    state: customer.state || "",
    pincode: customer.pincode || "",
    loanType: customer.loanType || "",
    loanAmount: customer.loanAmount || "",
    loanStatus: customer.loanStatus || "",
    source: customer.source || "",
    assignedTo: customer.assignedTo || "",
    status: customer.status || "Active",
    notes: customer.notes || "",
    documents: Array.isArray(customer.documents)
      ? customer.documents
      : [],
    createdAt:
      customer.createdAt || new Date().toISOString(),
    updatedAt:
      customer.updatedAt || new Date().toISOString(),
  };
}

/* =========================================================
   CUSTOMER PROVIDER
========================================================= */

export function CustomerProvider({ children }) {
  const [customers, setCustomers] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);

      if (saved) {
        const parsed = JSON.parse(saved);

        if (Array.isArray(parsed)) {
          return parsed.map(normalizeCustomer);
        }
      }

      return initialCustomers.map(normalizeCustomer);
    } catch (error) {
      console.error(
        "Unable to load customers:",
        error
      );

      return initialCustomers.map(normalizeCustomer);
    }
  });

  /* =======================================================
     SAVE TO LOCAL STORAGE
  ======================================================= */

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(customers)
      );
    } catch (error) {
      console.error(
        "Unable to save customers:",
        error
      );
    }
  }, [customers]);

  /* =======================================================
     ADD CUSTOMER
  ======================================================= */

  const addCustomer = (customer) => {
    const newCustomer = normalizeCustomer({
      ...customer,
      id:
        customer?.id ||
        `CUS-${Date.now()}`,
      createdAt:
        customer?.createdAt ||
        new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });

    setCustomers((previous) => [
      newCustomer,
      ...previous,
    ]);

    return newCustomer;
  };

  /* =======================================================
     UPDATE CUSTOMER
  ======================================================= */

  const updateCustomer = (
    id,
    updatedData
  ) => {
    let updatedCustomer = null;

    setCustomers((previous) =>
      previous.map((customer) => {
        if (customer.id !== id) {
          return customer;
        }

        updatedCustomer = {
          ...customer,
          ...updatedData,
          id: customer.id,
          createdAt: customer.createdAt,
          updatedAt: new Date().toISOString(),
        };

        return updatedCustomer;
      })
    );

    return updatedCustomer;
  };

  /* =======================================================
     UPDATE CUSTOMER DOCUMENTS
  ======================================================= */

  const updateCustomerDocuments = (
    id,
    documents
  ) => {
    setCustomers((previous) =>
      previous.map((customer) =>
        customer.id === id
          ? {
              ...customer,
              documents: Array.isArray(documents)
                ? documents
                : [],
              updatedAt:
                new Date().toISOString(),
            }
          : customer
      )
    );
  };

  /* =======================================================
     ADD SINGLE DOCUMENT
  ======================================================= */

  const addCustomerDocument = (
    id,
    document
  ) => {
    setCustomers((previous) =>
      previous.map((customer) => {
        if (customer.id !== id) {
          return customer;
        }

        return {
          ...customer,
          documents: [
            ...(customer.documents || []),
            document,
          ],
          updatedAt:
            new Date().toISOString(),
        };
      })
    );
  };

  /* =======================================================
     REMOVE DOCUMENT
  ======================================================= */

  const removeCustomerDocument = (
    customerId,
    documentId
  ) => {
    setCustomers((previous) =>
      previous.map((customer) => {
        if (customer.id !== customerId) {
          return customer;
        }

        return {
          ...customer,
          documents: (
            customer.documents || []
          ).filter(
            (document) =>
              document.id !== documentId
          ),
          updatedAt:
            new Date().toISOString(),
        };
      })
    );
  };

  /* =======================================================
     DELETE CUSTOMER
  ======================================================= */

  const deleteCustomer = (id) => {
    setCustomers((previous) =>
      previous.filter(
        (customer) => customer.id !== id
      )
    );
  };

  /* =======================================================
     DELETE MULTIPLE CUSTOMERS
  ======================================================= */

  const deleteCustomers = (ids = []) => {
    if (!Array.isArray(ids) || ids.length === 0) {
      return;
    }

    const idSet = new Set(ids);

    setCustomers((previous) =>
      previous.filter(
        (customer) =>
          !idSet.has(customer.id)
      )
    );
  };

  /* =======================================================
     GET CUSTOMER BY ID
  ======================================================= */

  const getCustomerById = (id) => {
    return customers.find(
      (customer) => customer.id === id
    );
  };

  /* =======================================================
     FIND CUSTOMER BY PHONE
  ======================================================= */

  const getCustomerByPhone = (phone) => {
    const normalizedPhone = String(
      phone || ""
    ).replace(/\D/g, "");

    if (!normalizedPhone) {
      return undefined;
    }

    return customers.find(
      (customer) =>
        String(customer.phone || "").replace(
          /\D/g,
          ""
        ) === normalizedPhone
    );
  };

  /* =======================================================
     FIND CUSTOMER BY EMAIL
  ======================================================= */

  const getCustomerByEmail = (email) => {
    const normalizedEmail = String(
      email || ""
    )
      .trim()
      .toLowerCase();

    if (!normalizedEmail) {
      return undefined;
    }

    return customers.find(
      (customer) =>
        String(customer.email || "")
          .trim()
          .toLowerCase() === normalizedEmail
    );
  };

  /* =======================================================
     CHECK DUPLICATE CUSTOMER
  ======================================================= */

  const isDuplicateCustomer = (
    customer,
    excludeId = null
  ) => {
    const email = String(
      customer?.email || ""
    )
      .trim()
      .toLowerCase();

    const phone = String(
      customer?.phone || ""
    ).replace(/\D/g, "");

    return customers.some((existing) => {
      if (
        excludeId &&
        existing.id === excludeId
      ) {
        return false;
      }

      const existingEmail = String(
        existing.email || ""
      )
        .trim()
        .toLowerCase();

      const existingPhone = String(
        existing.phone || ""
      ).replace(/\D/g, "");

      if (
        email &&
        existingEmail &&
        email === existingEmail
      ) {
        return true;
      }

      if (
        phone &&
        existingPhone &&
        phone === existingPhone
      ) {
        return true;
      }

      return false;
    });
  };

  /* =======================================================
     IMPORT MULTIPLE CUSTOMERS
  ======================================================= */

  const importCustomers = (
    importedCustomers = []
  ) => {
    if (
      !Array.isArray(importedCustomers) ||
      importedCustomers.length === 0
    ) {
      return [];
    }

    const addedCustomers = [];

    setCustomers((previous) => {
      const existingEmails = new Set(
        previous
          .map((customer) =>
            String(
              customer.email || ""
            )
              .trim()
              .toLowerCase()
          )
          .filter(Boolean)
      );

      const existingPhones = new Set(
        previous
          .map((customer) =>
            String(
              customer.phone || ""
            ).replace(/\D/g, "")
          )
          .filter(Boolean)
      );

      const importedEmails = new Set();
      const importedPhones = new Set();

      const uniqueCustomers = [];

      importedCustomers.forEach(
        (customer, index) => {
          const email = String(
            customer.email || ""
          )
            .trim()
            .toLowerCase();

          const phone = String(
            customer.phone || ""
          ).replace(/\D/g, "");

          /* Duplicate with existing customer */

          if (
            email &&
            existingEmails.has(email)
          ) {
            return;
          }

          if (
            phone &&
            existingPhones.has(phone)
          ) {
            return;
          }

          /* Duplicate inside current import */

          if (
            email &&
            importedEmails.has(email)
          ) {
            return;
          }

          if (
            phone &&
            importedPhones.has(phone)
          ) {
            return;
          }

          const newCustomer =
            normalizeCustomer({
              ...customer,
              id:
                customer.id ||
                `CUS-${Date.now()}-${index}`,
              status:
                customer.status ||
                "Active",
              createdAt:
                customer.createdAt ||
                new Date().toISOString(),
              updatedAt:
                new Date().toISOString(),
            });

          uniqueCustomers.push(
            newCustomer
          );

          addedCustomers.push(
            newCustomer
          );

          if (email) {
            existingEmails.add(email);
            importedEmails.add(email);
          }

          if (phone) {
            existingPhones.add(phone);
            importedPhones.add(phone);
          }
        }
      );

      return [
        ...uniqueCustomers,
        ...previous,
      ];
    });

    return addedCustomers;
  };

  /* =======================================================
     SEARCH CUSTOMER
  ======================================================= */

  const searchCustomers = (query = "") => {
    const searchQuery = String(query)
      .trim()
      .toLowerCase();

    if (!searchQuery) {
      return customers;
    }

    return customers.filter((customer) => {
      return (
        String(customer.fullName || "")
          .toLowerCase()
          .includes(searchQuery) ||
        String(customer.phone || "")
          .toLowerCase()
          .includes(searchQuery) ||
        String(customer.email || "")
          .toLowerCase()
          .includes(searchQuery) ||
        String(customer.id || "")
          .toLowerCase()
          .includes(searchQuery) ||
        String(customer.panNumber || "")
          .toLowerCase()
          .includes(searchQuery) ||
        String(customer.loanType || "")
          .toLowerCase()
          .includes(searchQuery)
      );
    });
  };

  /* =======================================================
     CUSTOMER STATS
  ======================================================= */

  const customerStats = useMemo(() => {
    const total = customers.length;

    const active = customers.filter(
      (customer) =>
        String(customer.status)
          .toLowerCase() === "active"
    ).length;

    const inactive = customers.filter(
      (customer) =>
        String(customer.status)
          .toLowerCase() === "inactive"
    ).length;

    const loanCustomers =
      customers.filter(
        (customer) =>
          customer.loanType
      ).length;

    return {
      total,
      active,
      inactive,
      loanCustomers,
    };
  }, [customers]);

  /* =======================================================
     CONTEXT VALUE
  ======================================================= */

  const value = useMemo(
    () => ({
      customers,

      addCustomer,
      updateCustomer,

      deleteCustomer,
      deleteCustomers,

      getCustomerById,
      getCustomerByPhone,
      getCustomerByEmail,

      isDuplicateCustomer,

      importCustomers,
      searchCustomers,

      updateCustomerDocuments,
      addCustomerDocument,
      removeCustomerDocument,

      customerStats,
    }),
    [customers]
  );

  return (
    <CustomerContext.Provider value={value}>
      {children}
    </CustomerContext.Provider>
  );
}

/* =========================================================
   USE CUSTOMERS HOOK
========================================================= */

export function useCustomers() {
  const context =
    useContext(CustomerContext);

  if (!context) {
    throw new Error(
      "useCustomers must be used inside CustomerProvider"
    );
  }

  return context;
}

