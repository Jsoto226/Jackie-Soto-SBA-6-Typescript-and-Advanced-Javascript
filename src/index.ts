import { Product } from "./models/Product.js";
import { calculateDiscount } from "./utils/discountCalculator.js";
import { calculateTax } from "./utils/taxCalculator.js";
import { fetchProducts } from "./services/apiService.js";
import { APIError } from "./utils/errorHandler.js";

console.log("SBA 6 is running!");

const product1 = new Product(1, "Mascara", 9.99, 10.48, "beauty");
// console.log(product1);
product1.displayDetails();

console.log("Discount amount:", calculateDiscount(100, 20));

console.log("Discounted price:", product1.getPriceWithDiscount().toFixed(2));

console.log("Grocery tax:", calculateTax(100, "groceries"));
console.log("Beauty tax:", calculateTax(100, "beauty"));

try {
  const products = await fetchProducts();

for (const item of products) {
    // console.log(item.title);
    const product = new Product(
        item.id,
        item.title,
        item.price,
        item.discountPercentage,
        item.category
    );

    product.displayDetails();

const discountedPrice = product.getPriceWithDiscount();
const tax = calculateTax(discountedPrice, product1.category);
const finalPrice = discountedPrice + tax;

console.log("Discounted Price:", discountedPrice.toFixed(2));
console.log("Tax:", tax.toFixed(2));
console.log("Final Price:", finalPrice.toFixed(2));
console.log("-------------------");
}

//   console.log(products);
  // } catch (error) {
} catch (error) {
  if (error instanceof APIError) {
    console.error("API Error:", error.message);
  } else {
    console.error("An unexpected error occured:", error);
  }
}
