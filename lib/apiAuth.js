export function isAdmin(session) {
  return Boolean(session?.user && session.user.role === "admin");
}

