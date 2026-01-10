import React, { useEffect, useState } from "react";
import UploadForm from "../components/UploadForm";
import InvoiceTable from "../components/InvoicesTable";
import { getInvoices, Invoice } from "../services/api";

const Home: React.FC = () => {
  const [invoices, setInvoices] = useState<Invoice[]>([]);

  const fetchInvoices = async () => {
    try {
      const data = await getInvoices();
      setInvoices(data);
    } catch (err) {
      console.error("Error fetching invoices", err);
    }
  };

  useEffect(() => {
    fetchInvoices();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>AI Document Automation Dashboard</h1>

      {/* Upload PDF */}
      <UploadForm onUploadSuccess={fetchInvoices} />

      {/* Invoice Table */}
      <InvoiceTable invoices={invoices} />
    </div>
  );
};

export default Home;
