// Return a translation key, so validation messages work in either language.
export function validateEmail(value) {
  const email = value.trim();
  if (!email) return 'emailErrorEmpty';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return 'emailErrorInvalid';
  return null;
}
