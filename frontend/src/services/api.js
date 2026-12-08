import axios from "axios";
import {
  deleteLocalCalculation,
  getLocalHistory,
  isLocalCalculationId,
  saveLocalCalculation
} from "../utils/emi";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
  headers: { "Content-Type": "application/json" },
  timeout: 2500
});

function shouldFallbackToLocal(error) {
  return !error.response || error.response.status >= 500;
}

export async function calculateEMI(payload) {
  try {
    const response = await api.post("/emi/calculate", payload);
    return { data: response.data.data, storageMode: "server" };
  } catch (error) {
    if (!shouldFallbackToLocal(error)) throw error;
    return { data: saveLocalCalculation(payload), storageMode: "chrome" };
  }
}

export async function getHistory() {
  try {
    const response = await api.get("/emi/history");
    return { items: response.data.data, storageMode: "server" };
  } catch (error) {
    if (!shouldFallbackToLocal(error)) throw error;
    return { items: getLocalHistory(), storageMode: "chrome" };
  }
}

export async function deleteHistoryItem(id) {
  if (isLocalCalculationId(id)) {
    deleteLocalCalculation(id);
    return { storageMode: "chrome" };
  }

  try {
    const response = await api.delete(`/emi/history/${id}`);
    return { ...response.data, storageMode: "server" };
  } catch (error) {
    if (!shouldFallbackToLocal(error)) throw error;
    deleteLocalCalculation(id);
    return { storageMode: "chrome" };
  }
}
