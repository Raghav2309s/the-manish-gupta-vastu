export const MAX_CART_QUANTITY = 99;

export function validateStoredCart(
  value: unknown,
  knownProductIds: ReadonlySet<string>,
): Record<string, number> {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return {};
  }

  const validated: Record<string, number> = {};
  for (const [productId, quantity] of Object.entries(value)) {
    if (!knownProductIds.has(productId)) continue;
    if (typeof quantity !== "number") continue;
    if (!Number.isFinite(quantity) || !Number.isInteger(quantity) || quantity <= 0) continue;
    validated[productId] = Math.min(quantity, MAX_CART_QUANTITY);
  }
  return validated;
}
