import { APIError } from "../utils/errorHandler.js";

 const API_URL = "https://dummyjson.com/products?limit=3";
// const API_URL = "https://dummyjson.com/productsXYZ?limit=3"; // We breaking things for testing

export async function fetchProducts() {
  const response = await fetch(API_URL);

  if (!response.ok) {
    // throw new Error("Failed to fetch products"); Old testing to ensure error was working
    throw new APIError("Failed to fetch products");
  }
  const data = await response.json();

  return data.products;
}
