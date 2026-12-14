import { Product } from "./models/Product.js";
import { calculateTax } from "./utils/taxCalculator.js";
import { fetchProducts } from "./services/apiService.js";
import { APIError } from "./utils/errorHandler.js";

console.log("SBA 6 is running!");

try {
  const products = await fetchProducts();

  // Loops through the retrieved products and creates
  // a new Product instance for each item.

  for (const item of products) {
    const product = new Product(
      item.id,
      item.title,
      item.price,
      item.discountPercentage,
      item.category,
    );

    product.displayDetails();

    // Calculates the discount price, applicable tax,
    //  and the final price for each product.

    const discountedPrice = product.getPriceWithDiscount();
    const tax = calculateTax(discountedPrice, product.category);
    const finalPrice = discountedPrice + tax;

    console.log("Discounted Price:", discountedPrice.toFixed(2));
    console.log("Tax:", tax.toFixed(2));
    console.log("Final Price:", finalPrice.toFixed(2));
    console.log("-------------------");
  }
} catch (error) {
  // Handles API errors and unexpected errors by displaying
  // meaningful messages in the console.
  if (error instanceof APIError) {
    console.error("API Error:", error.message);
  } else {
    console.error("An unexpected error occured:", error);
  }
}
