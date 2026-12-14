// The Product class represents an invidivual product and stores
// its ID, name, price, discount percentage, the category.
import { calculateDiscount } from "../utils/discountCalculator.js";
export class Product {
  id: number;
  title: string;
  price: number;
  discountPercentage: number;
  category: string;

// The constructor assigns the provided values to each new product.
constructor(
    id: number,
    title: string,
    price: number,
    discountPercentage: number,
    category: string,
  ) {
    this.id = id;
    this.title = title;
    this.price = price;
    this.discountPercentage = discountPercentage;
    this.category = category;
  }
//  Displays the product's details in the console
  displayDetails(): void {
    console.log("Product ID:", this.id);
    console.log("Product Name:", this.title);
    console.log("Product Price:", this.price);
    console.log("Product Discount Percentage:", this.discountPercentage);
    console.log("Category:", this.category);
  }

  // Calculates the discount amount and subtracts it
  // from the original price to return the discounted price.
  getPriceWithDiscount(): number {
    // How the discounted price is calculated
    const discount = calculateDiscount(this.price, this.discountPercentage);
    return this.price - discount;
  }
}
