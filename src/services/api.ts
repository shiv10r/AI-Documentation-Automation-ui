import axios from "axios";

export interface Invoice {
  id: number;
  invoiceNumber: string;
  date: string;
  amount: string;
  vendorName: string;
  customerName: string;
}

// Replace with your backend URL
const API_URL = "https://localhost:44385/api/Document";

export const getInvoices = async (): Promise<Invoice[]> => {
  const response = await axios.get<Invoice[]>(API_URL);
  return response.data;
};
