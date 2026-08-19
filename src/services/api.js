import axios from "axios";

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
  timeout: 8000,
});

export const productApi = {
  getProducts: async () => productsFallback(),
};

const productsFallback = async () => {
  const { products } = await import("../data/products");
  return { data: products };
};