// Calculates tax based on the product's category.
// Groceries are taxed at 3%, while all the other products
// are taxed at 4.75%

export function calculateTax(
price: number,
category: string,
): number {
    
        if (category === "groceries") {
            return price * 0.03;
        } else {
            return price * 0.0475;
        }
}