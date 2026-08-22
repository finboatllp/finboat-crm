import { useMemo, useState } from "react";
import {
  Download,
  Filter,
  Plus,
  SlidersHorizontal,
} from "lucide-react";

import Button from "../../components/common/Button";
import SearchBox from "../../components/common/SearchBox";

import CustomerTable from "./components/CustomerTable";
import CustomerMobileCard from "./components/CustomerMobileCard";

const customersData = [
  {
    id: "CUS-1001",
    name: "Rahul Sharma",
    phone: "+91 98765 43210",
    email: "rahul.sharma@gmail.com",
    loanType: "Personal Loan",
    amount: "₹4,50,000",
    status: "Active",
    assignedTo: "Amit Kumar",
    joined: "18 Aug 2026",
  },

  {
    id: "CUS-1002",
    name: "Priya Singh",
    phone: "+91 98765 11223",
    email: "priya.singh@gmail.com",
    loanType: "Business Loan",
    amount: "₹12,00,000",
    status: "Active",
    assignedTo: "Neha Verma",
    joined: "17 Aug 2026",
  },

  {
    id: "CUS-1003",
    name: "Amit Kumar",
    phone: "+91 98111 22334",
    email: "amit.kumar@gmail.com",
    loanType: "Home Loan",
    amount: "₹28,00,000",
    status: "Active",
    assignedTo: "Rahul Mehta",
    joined: "15 Aug 2026",
  },

  {
    id: "CUS-1004",
    name: "Neha Verma",
    phone: "+91 98989 33445",
    email: "neha.verma@gmail.com",
    loanType: "Personal Loan",
    amount: "₹6,00,000",
    status: "Pending",
    assignedTo: "Amit Kumar",
    joined: "14 Aug 2026",
  },

  {
    id: "CUS-1005",
    name: "Vikas Gupta",
    phone: "+91 97654 44556",
    email: "vikas.gupta@gmail.com",
    loanType: "Car Loan",
    amount: "₹8,50,000",
    status: "Active",
    assignedTo: "Neha Verma",
    joined: "12 Aug 2026",
  },

  {
    id: "CUS-1006",
    name: "Pooja Sharma",
    phone: "+91 96543 55667",
    email: "pooja.sharma@gmail.com",
    loanType: "Education Loan",
    amount: "₹5,00,000",
    status: "Inactive",
    assignedTo: "Rahul Mehta",
    joined: "10 Aug 2026",
  },

  {
    id: "CUS-1007",
    name: "Rohit Singh",
    phone: "+91 95432 66778",
    email: "rohit.singh@gmail.com",
    loanType: "Business Loan",
    amount: "₹15,00,000",
    status: "Active",
    assignedTo: "Amit Kumar",
    joined: "08 Aug 2026",
  },

  {
    id: "CUS-1008",
    name: "Anjali Verma",
    phone: "+91 94321 77889",
    email: "anjali.verma@gmail.com",
    loanType: "Home Loan",
    amount: "₹32,00,000",
    status: "Active",
    assignedTo: "Neha Verma",
    joined: "06 Aug 2026",
  },
];

export default function Customers() {
  const [search, setSearch] = useState("");

  const [status, setStatus] = useState("All");

  const [loanType, setLoanType] = useState("All");

  const filteredCustomers = useMemo(() => {
    return customersData.filter((customer) => {
      const searchText = search.toLowerCase().trim();

      const matchesSearch =
        customer.name
          .toLowerCase()
          .includes(searchText) ||
        customer.id
          .toLowerCase()
          .includes(searchText) ||
        customer.phone
          .toLowerCase()
          .includes(searchText) ||
        customer.email
          .toLowerCase()
          .includes(searchText);

      const matchesStatus =
        status === "All" ||
        customer.status === status;

      const matchesLoanType =
        loanType === "All" ||
        customer.loanType === loanType;

      return (
        matchesSearch &&
        matchesStatus &&
        matchesLoanType
      );
    });
  }, [search, status, loanType]);

  return (
    <div className="w-full min-w-0 space-y-5">

      {/* =====================================================
          PAGE HEADER
      ===================================================== */}

      <section className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

        {/* Heading */}

        <div className="min-w-0">

          <p className="text-sm font-medium text-gray-500">
            Customer Management
          </p>

          <h1 className="mt-1 text-2xl font-bold tracking-tight text-[#111111] sm:text-3xl">
            Customers
          </h1>

          <p className="mt-1.5 max-w-xl text-xs leading-5 text-gray-400 sm:text-sm">
            Manage and track all your customers from one place.
          </p>

        </div>

        {/* Actions */}

        <div className="flex w-full gap-2 sm:w-auto">

          <Button
            variant="secondary"
            icon={Download}
            className="flex-1 sm:flex-none"
          >
            Export
          </Button>

          <Button
            icon={Plus}
            className="flex-1 sm:flex-none"
          >
            Add Customer
          </Button>

        </div>

      </section>

      {/* =====================================================
          FILTER CARD
      ===================================================== */}

      <section className="w-full rounded-2xl border border-gray-200 bg-white p-3.5 sm:p-4">

        <div className="grid grid-cols-1 gap-3 lg:grid-cols-[minmax(260px,1fr)_160px_180px_auto] lg:items-center">

          {/* SEARCH */}

          <div className="w-full">

            <SearchBox
              value={search}
              onChange={setSearch}
              placeholder="Search customer, ID, phone or email..."
            />

          </div>

          {/* STATUS FILTER */}

          <div className="relative w-full">

            <Filter
              size={15}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <select
              value={status}
              onChange={(event) =>
                setStatus(event.target.value)
              }
              className="
                h-10
                w-full
                appearance-none
                rounded-lg
                border
                border-gray-200
                bg-white
                pl-9
                pr-3
                text-xs
                font-medium
                text-gray-600
                outline-none
                transition
                focus:border-[#16A34A]
                focus:ring-2
                focus:ring-[#16A34A]/10
              "
            >

              <option value="All">
                All Status
              </option>

              <option value="Active">
                Active
              </option>

              <option value="Pending">
                Pending
              </option>

              <option value="Inactive">
                Inactive
              </option>

            </select>

          </div>

          {/* LOAN TYPE FILTER */}

          <div className="relative w-full">

            <SlidersHorizontal
              size={15}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <select
              value={loanType}
              onChange={(event) =>
                setLoanType(event.target.value)
              }
              className="
                h-10
                w-full
                appearance-none
                rounded-lg
                border
                border-gray-200
                bg-white
                pl-9
                pr-3
                text-xs
                font-medium
                text-gray-600
                outline-none
                transition
                focus:border-[#16A34A]
                focus:ring-2
                focus:ring-[#16A34A]/10
              "
            >

              <option value="All">
                All Loan Types
              </option>

              <option value="Personal Loan">
                Personal Loan
              </option>

              <option value="Business Loan">
                Business Loan
              </option>

              <option value="Home Loan">
                Home Loan
              </option>

              <option value="Car Loan">
                Car Loan
              </option>

              <option value="Education Loan">
                Education Loan
              </option>

            </select>

          </div>

          {/* RESULT COUNT */}

          <div className="flex h-10 items-center rounded-lg bg-[#F7F8F7] px-3 text-xs text-gray-500 lg:justify-center">

            <span>
              Showing{" "}

              <strong className="font-semibold text-gray-800">
                {filteredCustomers.length}
              </strong>

              {" "}customers
            </span>

          </div>

        </div>

      </section>

      {/* =====================================================
          DESKTOP CUSTOMER TABLE
      ===================================================== */}

      <div className="hidden w-full min-w-0 md:block">

        <CustomerTable
          customers={filteredCustomers}
        />

      </div>

      {/* =====================================================
          MOBILE CUSTOMER CARDS
      ===================================================== */}

      <div className="grid w-full min-w-0 grid-cols-1 gap-3 md:hidden">

        {filteredCustomers.length > 0 ? (

          filteredCustomers.map((customer) => (
            <CustomerMobileCard
              key={customer.id}
              customer={customer}
            />
          ))

        ) : (

          <div className="rounded-2xl border border-gray-200 bg-white px-5 py-12 text-center">

            <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-gray-100 text-gray-400">
              <Filter size={19} />
            </div>

            <h3 className="mt-3 text-sm font-semibold text-gray-700">
              No customers found
            </h3>

            <p className="mx-auto mt-1 max-w-xs text-xs leading-5 text-gray-400">
              Try changing your search or filter options.
            </p>

            <button
              type="button"
              onClick={() => {
                setSearch("");
                setStatus("All");
                setLoanType("All");
              }}
              className="mt-4 text-xs font-semibold text-[#16A34A] hover:text-[#15803D]"
            >
              Clear Filters
            </button>

          </div>

        )}

      </div>

    </div>
  );
}