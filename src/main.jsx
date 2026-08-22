import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

import { LeadProvider } from "./context/LeadContext";
import { CustomerProvider } from "./context/CustomerContext";
import { EmployeeProvider } from "./context/EmployeeContext";
import "./index.css";

ReactDOM.createRoot(
  document.getElementById("root")
).render(
  <React.StrictMode>
    <EmployeeProvider>
    <LeadProvider>
      <CustomerProvider>
        <App />
      </CustomerProvider>
    </LeadProvider>
    </EmployeeProvider>
  </React.StrictMode>
);