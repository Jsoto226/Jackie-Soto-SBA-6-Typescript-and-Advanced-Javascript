import { Product } from "./models/Product.js";
import { calculateDiscount } from "./utils/discountCalculator.js";
import { calculateTax } from "./utils/taxCalculator.js";
import { fetchProducts } from "./services/apiService.js";


console.log("SBA 6 is running!");

const product1 = new Product(1, "Mascara", 9.99, 10.48, "beauty");
// console.log(product1);
product1.displayDetails();

console.log("Discount amount:", calculateDiscount(100, 20));

console.log("Discounted price:", product1.getPriceWithDiscount().toFixed(2));

console.log("Grocery tax:", calculateTax(100, "groceries"));
console.log("Beauty tax:", calculateTax(100, "beauty"));

const products = await fetchProducts();
console.log(products);