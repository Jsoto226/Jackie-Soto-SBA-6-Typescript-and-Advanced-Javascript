// Calculates the dolla amount saved using the product's
// original price and discount percentage.

export function calculateDiscount(
    price: number,
    discountPercentage: number
): number {
return price * (discountPercentage / 100);

}