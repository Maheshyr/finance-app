import React from "react";
import CustomerTable from "../components/Table/CustomerList";


export default function CustomerPage() {
  return (
    <div className="table-section">
      <h2 className="section-title">Customers</h2>
      <CustomerTable />
    </div>
  );
}
