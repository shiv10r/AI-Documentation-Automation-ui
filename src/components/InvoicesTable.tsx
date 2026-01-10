import React from "react";
import { Invoice } from "../services/api";

interface InvoiceTableProps {
  invoices: Invoice[];
}

const InvoiceTable: React.FC<InvoiceTableProps> = ({ invoices }) => {
  return (
    <table
      border={1}
      style={{
        width: "100%",
        textAlign: "left",
        marginTop: "20px",
        borderCollapse: "collapse",
      }}
    >
      <thead style={{ backgroundColor: "#f0f0f0" }}>
        <tr>
          <th>Invoice #</th>
          <th>Date</th>
          <th>Amount</th>
          <th>Vendor</th>
          <th>Customer</th>
        </tr>
      </thead>
      <tbody>
        {invoices.length === 0 ? (
          <tr>
            <td colSpan={5}>No invoices found</td>
          </tr>
        ) : (
          invoices.map((inv) => (
            <tr key={inv.id}>
              <td>{inv.invoiceNumber}</td>
              <td>{inv.date}</td>
              <td>{inv.amount}</td>
              <td>{inv.vendorName}</td>
              <td>{inv.customerName}</td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  );
};

export default InvoiceTable;
