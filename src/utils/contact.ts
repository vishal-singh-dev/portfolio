/**
 * Email is stored base64-encoded and only decoded when a visitor clicks.
 * That keeps the plain address out of the page HTML and out of the JS bundle,
 * so simple scrapers (regex over HTML/JS for "@") don't find it.
 *
 * To change the address: btoa('you@example.com') in the browser console,
 * then paste the result below.
 */
const ENCODED_EMAIL = 'Y29udGFjdC52aXNoYWxzaW5naC5kZXZAZ21haWwuY29t';

export const getEmail = (): string => atob(ENCODED_EMAIL);

/** Open the visitor's mail app addressed to me. */
export const openEmail = (): void => {
  window.location.href = `mailto:${getEmail()}`;
};
