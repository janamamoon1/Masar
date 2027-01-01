// No credentials, actual account, payment or access token is stored.
// Preview preferences only; replace with backend-managed session before deployment.
const memory = new Map();
export const previewStorage = {
  getItem(key) { try { return sessionStorage.getItem(key) ?? memory.get(key) ?? null; } catch { return memory.get(key) ?? null; } },
  setItem(key, value) { memory.set(key, String(value)); try { sessionStorage.setItem(key, String(value)); } catch {} },
  removeItem(key) { memory.delete(key); try { sessionStorage.removeItem(key); } catch {} },
};
export function getLanguage() { return previewStorage.getItem('masar-language') === 'ar' ? 'ar' : 'en'; }
export function setLanguage(language) {
  const lang = language === 'ar' ? 'ar' : 'en';
  previewStorage.setItem('masar-language', lang);
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  window.dispatchEvent(new CustomEvent('masar:language', { detail: lang }));
}
export function getRole() { return previewStorage.getItem('masar-preview-role') || 'owner'; }
export function setRole(role) { previewStorage.setItem('masar-preview-role', role === 'owner' ? 'owner' : 'employee'); }
export function resetDemoSession() {
  ['masar_student_consent_v1','masarSelectedTrip','masarDemoBooking','masar-preview-role'].forEach(key => previewStorage.removeItem(key));
}
