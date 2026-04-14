/**
 * Product pricing utility functions for Layestore.
 *
 * These helpers encapsulate the discount and cart-total logic that is used
 * throughout the storefront so that it can be unit-tested independently of
 * the React UI layer.
 */

/**
 * Calculate the absolute discount amount (how much the customer saves).
 * @param {number} oldPrice - Original price before discount.
 * @param {number} newPrice - Current (discounted) price.
 * @returns {number} The savings amount (oldPrice − newPrice).
 */
function calculateDiscount(oldPrice, newPrice) {
  return oldPrice - newPrice;
}

/**
 * Calculate the discount percentage.
 * @param {number} oldPrice - Original price before discount.
 * @param {number} newPrice - Current (discounted) price.
 * @returns {number} Discount as a percentage of the old price (0-100).
 *                   Returns 0 when oldPrice is 0 to avoid division by zero.
 */
function calculateDiscountPercentage(oldPrice, newPrice) {
  if (oldPrice === 0) return 0;
  return ((oldPrice - newPrice) / oldPrice) * 100;
}

/**
 * Return the price that should be displayed to the customer.
 * This is always the newPrice (the discounted price).
 * @param {{ oldPrice: number, newPrice: number }} product
 * @returns {number}
 */
function getDisplayedPrice(product) {
  return product.newPrice;
}

/**
 * Determine whether a product currently has an active discount.
 * @param {{ oldPrice: number, newPrice: number }} product
 * @returns {boolean}
 */
function hasDiscount(product) {
  return product.oldPrice > product.newPrice;
}

/**
 * Calculate the cart total based on the displayed (new) prices.
 * @param {Array<{ newPrice: number }>} cartItems
 * @returns {number}
 */
function calculateCartTotal(cartItems) {
  return cartItems.reduce((sum, item) => sum + item.newPrice, 0);
}

/**
 * Calculate total savings across all items in the cart.
 * @param {Array<{ oldPrice: number, newPrice: number }>} cartItems
 * @returns {number}
 */
function calculateCartSavings(cartItems) {
  return cartItems.reduce(
    (sum, item) => sum + (item.oldPrice - item.newPrice),
    0,
  );
}

module.exports = {
  calculateDiscount,
  calculateDiscountPercentage,
  getDisplayedPrice,
  hasDiscount,
  calculateCartTotal,
  calculateCartSavings,
};
