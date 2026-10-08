import { withAuth } from "next-auth/middleware"
import { NextResponse } from "next/server"
import { isAdminEmail } from "@/lib/roles"

export default withAuth(
  function middleware(req) {
    const { token } = req.nextauth
    const isAdminPath = req.nextUrl.pathname.startsWith("/admin")
    // token.role is set by the jwt callback and falls back to the ADMIN_EMAILS list.
    const isAdmin = (token as any)?.role === "admin" || isAdminEmail(token?.email as string)

    if (isAdminPath && !isAdmin) {
      // Unauthenticated users go to login, signed-in non-admins go home.
      const destination = token ? "/" : "/login"
      return NextResponse.redirect(new URL(destination, req.url))
    }

    return NextResponse.next()
  },
  {
    callbacks: {
      // Let requests through to the middleware function above so we can make
      // the admin decision ourselves.
      authorized: () => true,
    },
  }
)

// Apply middleware to all routes except static assets and UploadThing (which
// authenticates its own requests).
export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.png$|.*\\.jpg$|.*\\.svg$|.*\\.ico$|api/uploadthing).*)",
  ],
}
