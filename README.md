# Jackie-Soto-SBA-6-Typescript-and-Advanced-Javascript
TypeScript and Advanced JavaScript SBA


## API Research

### API Endpoint
For this project, I used the DummyJSON API to retrieve product
information. With the help of a classmate, I learned how to use
the query parameter `?limit=3` to limit the results to three
products. The information is returned in JSON format.

API Endpoint: https://dummyjson.com/products?limit=3

### Product Properties
- `id` - Helps me identify each individual product and is represented as a number.
- `title` - Displays the name of the product as a string.
- `price` - Represents the original price of the product as a number.
- `discountPercentage` - Provides the percentage used to calculate the discount amount and the discounted price. This is represented as a number.
- `category` - Identifies the product's category and helps determine which tax rate to apply. This is represented as a string.

### API Response Structure
The DummyJSON API returns an object containing an array called `Products`. Each object inside the array represents an individual product and contains properties such as `title`, `price`, and `category`.

## Project Plan
1. I will create a `product` class that contains the propeties `id`, `title`, `price`, `discountPercentage`, and `category`. I will include two methods, `displayDetails()` to display the products information and `getPriceWithDiscount()` to return the products price after applying the discount.
2. Creating a `calculateDiscount()` function that uses the products original price and discount percentage to calculate the dollar amount of the customer with save.

3. Create a `calculateTax()` function that uses the products category to determine which tax rate to apply. Groceries will be taxed at a 3% rate, while all other products will be tax with a 4.75%. The function is requiered to return the dollar amount of tax.

4. Developing an API service thats uses `async/await` to retrieve three products from the DummyJSON API. Using the query parameter `?limit=3` to limit the number of products returned.

5. Implementing error handling using `try/catch` to manage errors that may occur when retrieving product information. Also create a custom error class to provide meaningful error messages and prevent the application from crashing unexpectedly. 

6. Use of `index.ts` will be accessable as the main entry point of the application. Retrieving product information from the API, create instances of the `Product` class, calculate discounts and taxes, as well display the results in the console.

7. I will test the application by running `npx tsc` to compile the TypeScript files and `node dist/index.js to execute the JavaScript files. Verifyinh the discounds and taxes are calculated corretly, and application handles said errors accordingly.




## Installation and Usage
1. Clone the repository from GitHub.
2. Open the project folder in VS code.
3. Open the terminal and run `npm install` to install the project dependencies.
4. Run `npx tsc` to compile the TypeScript files.
5. Run `node dist/index.js` to execute the application.
6. View the product information, discounts, taxes, and final prices in the console.
