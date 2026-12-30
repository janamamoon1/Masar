// Frontend-only adapter. Replace this function with the agreed ASP.NET API
// request when the Backend team provides its contract.
// This demo does not send an email, call a server, or store the address.
export async function requestPasswordReset(email) {
  if (!email) throw new Error('Email required');
  return { ok: true, demo: true };
}
