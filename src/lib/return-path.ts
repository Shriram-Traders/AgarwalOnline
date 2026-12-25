import { listPath } from "./lists/links";
import { schoolJoinPath } from "./schools/links";

/** Pages people commonly sign in from, and are sent back to afterwards. */
const EXACT = new Set([
  "/checkout", "/cart", "/catalog", "/school", "/delete-account",
  // the account pages a shortcut, a notification or a bookmark opens
  "/account", "/account/wishlist", "/account/orders", "/account/notifications", "/account/support",
  "/account/complaints", "/account/addresses", "/account/family",
]);

/**
 * Where to go after signing in, when the person started somewhere specific (checkout, a product,
 * a shared list), or null. Only these exact shapes are accepted, so the value can never send
 * someone off-site or to an unexpected page.
 */
export function returnPath(value: unknown) {
  if (typeof value !== "string") return null;
  if (EXACT.has(value)) return value;
  if (/^\/products\/[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value)) return value;
  // one order, conversation or list of the shopper's own (a notification opens these)
  if (/^\/account\/(orders|support|lists)\/[a-f\d]{24}$/.test(value)) return value;
  // the school area's own pages; its query (a search, a school) is dropped
  const schoolPage = value.split("?")[0];
  if (/^\/school\/(basket|checkout|catalog|quotations(\/[a-f\d]{24})?|products\/[a-z0-9]+(?:-[a-z0-9]+)*)$/.test(schoolPage)) return schoolPage;
  return listPath(value) ?? schoolJoinPath(value);
}
