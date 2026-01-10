import axios from "axios";

// Replace with your backend URL
const API_URL = "https://localhost:44385/api/Document/upload";

export interface Invoice {
  id: number;
  invoiceNumber: string;
  date: string;
  amount: string;
  vendorName: string;
  customerName: string;
}

export interface UploadResponse {
  message: string;
}

// Fetch all invoices
export const getInvoices = async (): Promise<Invoice[]> => {
  const response = await axios.get<Invoice[]>(API_URL);
  return response.data;
};

// Upload PDF
export const uploadPDF = async (file: File): Promise<UploadResponse> => {
  const formData = new FormData();
  formData.append("file", file);

  const response = await axios.post<UploadResponse>(
    `${API_URL}/upload`,
    formData,
    {
      headers: { "Content-Type": "multipart/form-data" },
    }
  );

  return response.data;
};
