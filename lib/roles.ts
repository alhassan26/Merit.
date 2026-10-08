// Pure helpers (no server-only imports) so they can also run in middleware.
export function getAdminEmails() {
  return (process.env.ADMIN_EMAILS || "")
    .split(",")
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean)
}

export function isAdminEmail(email) {
  if (!email) return false
  return getAdminEmails().includes(String(email).trim().toLowerCase())
}
