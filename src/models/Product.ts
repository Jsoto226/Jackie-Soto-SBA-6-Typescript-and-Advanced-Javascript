import { calculateDiscount } from "../utils/discountCalculator.js";

export class Product {
  id: number;
  title: string;
  price: number;
  discountPercentage: number;
  category: string;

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

 displayDetails(): void {

    console.log("Product ID:", this.id);
    console.log("Product Name:", this.title);
    console.log("Product Price:", this.price);
    console.log("Product Discount Percentage:", this.discountPercentage);
    console.log("Category:", this.category);

 }

 getPriceWithDiscount(): number {
  const discount = calculateDiscount (this.price, this.discountPercentage);
  return this.price - discount;

 }
}
