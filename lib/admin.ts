import { NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { isAdminEmail } from "@/lib/roles"

export async function getSessionUser() {
  const session = await getServerSession(authOptions)
  return session?.user ?? null
}

export function isAdminUser(user) {
  if (!user) return false
  return user.role === "admin" || isAdminEmail(user.email)
}

/**
 * Guard for admin API routes. Returns the admin user, or throws a tagged
 * object the route can turn into a 403/401 response.
 */
export async function requireAdmin() {
  const user = await getSessionUser()
  if (!user) {
    return {
      ok: false,
      response: NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 }),
    }
  }
  if (!isAdminUser(user)) {
    return {
      ok: false,
      response: NextResponse.json({ success: false, error: "Forbidden" }, { status: 403 }),
    }
  }
  return { ok: true, user }
}
