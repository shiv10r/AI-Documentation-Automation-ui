import React from "react";
import Header from "../components/Header";
import InvoiceTable from "../components/InvoicesTable"; // Make sure filename matches exactly

const Home: React.FC = () => {
  return (
    <div>
      <Header />
      <div style={{ padding: "20px" }}>
        <h2>Invoices</h2>
        <InvoiceTable />
      </div>
    </div>
  );
};

export default Home;
