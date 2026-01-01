import React from "react";
import UploadForm from "../components/UploadForm";
import InvoiceTable from "../components/InvoicesTable";

const Home: React.FC = () => {
  return (
    <div>
      <h1>AI Document Automation Dashboard</h1>
      <UploadForm />
      <InvoiceTable />
    </div>
  );
};

export default Home; // ✅ THIS is required for default import
