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
}
