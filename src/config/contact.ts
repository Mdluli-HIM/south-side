/**
 * Contact and ordering: the one file to change when the studio's Instagram
 * account and email go live. See "Ordering and contact" in README.md.
 *
 * While `ordersOpen` is false, every order button, Instagram link and
 * contact enquiry on the site opens an "Ordering opens soon" note instead,
 * and the handle and email below are not linked, shown or shipped to the
 * browser. Set it to true (after checking both values) and they become real
 * Instagram and email links again.
 */

// `as boolean` keeps TypeScript from treating `false` as a fixed value, so
// both branches below stay type-checked.
const ordersOpen = false as boolean;

// Planned, NOT live yet. Check both before setting `ordersOpen` to true.
const instagramHandle = "xibelani.traditional";
const email = "studio@xibelani.co.za";

// Each value is only filled in when orders are open, so while they are
// closed the minifier drops the handle and email from the client bundle.
export const contact = {
  ordersOpen,
  instagramHandle: ordersOpen ? instagramHandle : null,
  instagramUrl: ordersOpen
    ? `https://www.instagram.com/${instagramHandle}/`
    : null,
  email: ordersOpen ? email : null,
};

/** The message a visitor sends when ordering a piece (kept ready for launch). */
export function orderMessage(product: { code: string; name: string }) {
  return `Hi Xibelani, I want to order ${product.code} (${product.name}). My size is:`;
}

/** Instagram link with the order message filled in, or null while closed. */
export function instagramOrderUrl(product: { code: string; name: string }) {
  if (!contact.instagramUrl) return null;

  return `${contact.instagramUrl}?text=${encodeURIComponent(orderMessage(product))}`;
}

/** Email link with an optional subject, or null while closed. */
export function emailUrl(subject?: string) {
  if (!contact.email) return null;

  return subject
    ? `mailto:${contact.email}?subject=${encodeURIComponent(subject)}`
    : `mailto:${contact.email}`;
}
