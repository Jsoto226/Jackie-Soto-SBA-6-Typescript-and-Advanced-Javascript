// Uses async/await to retrieve three products
// from the DummyJSON API

import { APIError } from "../utils/errorHandler.js";

const API_URL = "https://dummyjson.com/products?limit=3";

export async function fetchProducts() {
  try {
    const response = await fetch(API_URL);

    // Checks whether the API request was successful
    // and throws a custom error if it fails

    if (!response.ok) {
      throw new APIError("Failed to fetch products");
    }

    const data = await response.json();

    return data.products;
  } catch (error) {
    if (error instanceof APIError) {
      throw error;
    }

    throw new APIError("Unable to retrieve product information");
  }
}
