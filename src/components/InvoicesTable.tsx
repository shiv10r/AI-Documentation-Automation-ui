import React, { useEffect, useState } from "react";
import { getInvoices, Invoice } from "../services/api";

const InvoiceTable: React.FC = () => {
  const [invoices, setInvoices] = useState<Invoice[]>([]);

  useEffect(() => {
    const fetchInvoices = async () => {
      const data = await getInvoices();
      setInvoices(data as Invoice[]); // Explicit cast to fix TS error
    };
    fetchInvoices();
  }, []);

  return (
    <table border={1} style={{ width: "100%", textAlign: "left", marginTop: "20px" }}>
      <thead>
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
          invoices.map((inv, idx) => (
            <tr key={idx}>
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
