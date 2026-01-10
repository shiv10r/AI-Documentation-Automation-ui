import React from "react";
import "../styles/dashboard.css";

const Header: React.FC = () => {
  return (
    <header className="header">
      <h1>AI Document Automation Dashboard</h1>
      <p>Upload PDFs and view extracted invoices</p>
    </header>
  );
};

export default Header;
