import axios from "axios";

export interface Invoice {
  invoiceNumber: string;
  date: string;
  amount: string;
  vendorName: string;
  customerName: string;
}

export const getInvoices = async (): Promise<Invoice[]> => {
  try {
    const response = await axios.get<Invoice[]>("https://localhost:44385/api/Document");
    return response.data;
  } catch (error) {
    console.error("API Error:", error);
    return [];
  }
};
