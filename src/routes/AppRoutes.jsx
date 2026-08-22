import { Navigate, Route, Routes } from "react-router-dom";

import Login from "../pages/Login/Login";
import ProtectedRoute from "../routes/ProtectedRoute";
import ForgotPassword from "../pages/ForgotPassword/ForgotPassword";
import ResetPassword from "../pages/ResetPassword/ResetPassword";

import MainLayout from "../components/layout/MainLayout";
import Dashboard from "../pages/Dashboard/Dashboard";
// import Customers from "../pages/Customers/Customers";
import Leads from "../pages/Leads/Leads";
import AddLead from "../pages/Leads/AddLead";
import LeadDetails from "../pages/Leads/LeadDetails";
import EditLead from "../pages/Leads/EditLead";
import LeadEdit from "../pages/Leads/LeadEdit";
import LeadList from "../pages/Leads/LeadList";
import CustomerList from "../pages/Customers/CustomerList";
import CustomerDetails from "../pages/Customers/CustomerDetails";
import AddCustomer from "../pages/Customers/AddCustomer";
import EditCustomer from "../pages/Customers/EditCustomer";
import EmployeeList from "../pages/Employees/EmployeeList";
import AddEmployee from "../pages/Employees/AddEmployee";
import EditEmployee from "../pages/Employees/EditEmployee";
import EmployeeDetails from "../pages/Employees/EmployeeDetails";
import AttendanceList from "../pages/Attendance/AttendanceList";
import AttendanceDetails from "../pages/Attendance/AttendanceDetails";
import AttendanceEdit from "../pages/Attendance/AttendanceEdit";
import AttendanceAdd from "../pages/Attendance/AttendanceAdd";
import AttendanceReports from "../pages/Attendance/AttendanceReports";
import AttendanceCalendar from "../pages/Attendance/AttendanceCalendar";




export default function AppRoutes() {
  return (
    <Routes>

      {/* 
          AUTH
       */}

      <Route
        path="/login"
        element={<Login />}
      />
       <Route element={<ProtectedRoute />}></Route>

      <Route
        path="/forgot-password"
        element={<ForgotPassword />}
      />

      <Route
        path="/reset-password"
        element={<ResetPassword />}
      />


      {/* CRM */}
      <Route element={<MainLayout />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/leads" element={<Leads />} />
        <Route path="/leads/:id" element={<LeadDetails />} />
        <Route path="/leads/add" element={<AddLead />} />
        <Route path="/leads/:id/edit" element={<EditLead />} />
        <Route path="/leads/list" element={<LeadList />} />
      </Route>


      <Route path="/customers" element={<CustomerList />} />

<Route
  path="/customers/add"
  element={<AddCustomer />}
/>

<Route
  path="/customers/:id"
  element={<CustomerDetails />}
/>
<Route
  path="/customers/:id/edit"
  element={<EditCustomer />}
/>

  <Route
  path="/employees"
  element={<EmployeeList />}
/>

<Route
  path="/employees/add"
  element={<AddEmployee />}
/>

 <Route
  path="/employees/:id/edit"
  element={<EditEmployee />}
/>
<Route
   path="/employees/:id"
  element={<EmployeeDetails />}

   />

<Route element={<MainLayout />}>

   <Route
  path="/attendance"
  element={<AttendanceList />}
/>

<Route
  path="/attendance/:id"
  element={<AttendanceDetails />}
/>
<Route
  path="/attendance/:id/edit"
  element={<AttendanceEdit />}
/>

<Route
  path="/attendance/add"
  element={<AttendanceAdd />}
/>

<Route
  path="/attendance/reports"
  element={<AttendanceReports />}
/>

<Route
  path="/attendance/calendar"
  element={<AttendanceCalendar />}
/>

</Route>

      <Route
        path="/"
        element={
          <Navigate
            to="/login"
            replace
          />
        }
      />

      {/* ==========================================
          404
      =========================================== */}

      <Route
        path="*"
        element={
          <Navigate
            to="/dashboard"
            replace
          />
        }
      />

    </Routes>
  );
}