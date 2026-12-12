# Jackie-Soto-SBA-6-Typescript-and-Advanced-Javascript
TypeScript and Advanced JavaScript SBA


## API Research

### API Endpoint
For this project, I will be using DummyJSON API to retrieve the product information. With the help of a cohort, they taught me how to change the query parameter and limit it to `?limit=3" so we can limit the results for three products. The goal for the information is the be returned in JSON formatting. Once ZOOM recording becomes available, we will adjust accordingly.

API Endpoint: https://dummyjson.com/products?limit=3

### Product Properties
- `id`- Helps me identify each individual product as is represented as a number 
- `title`- Displays the name of the product as a string.
- `price`- Represents the original price of the product as a number.
- `discountPercentage` - Provides the discount percentage used to calculate the discount amount and the new price. This is represented as a number.
- `category`- Identifies the product's category and helps determine which tax rate to apply. This is represented as a string as well.

### API Response Structure
The DummyJSON API returns an object containing an array called `products`. Each object inside the array represents an individual product and contains properties such as `title`, `price`, and `category`.

## Project Plan

## Installation and Usage