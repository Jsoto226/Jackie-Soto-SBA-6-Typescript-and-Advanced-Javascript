import { Product } from "./models/Product.js";
import { calculateDiscount } from "./utils/discountCalculator.js";

console.log("SBA 6 is running!");

const product1 = new Product(1, "Mascara", 9.99, 10.48, "beauty");
// console.log(product1);
product1.displayDetails();

console.log("Discount amount:", calculateDiscount(100, 20));

console.log("Discounted price:", product1.getPriceWithDiscount());