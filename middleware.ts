import { withAuth } from "next-auth/middleware"
import { NextResponse } from "next/server"

export default withAuth(
  function middleware(req) {
    // No specific middleware logic needed beyond NextAuth's session handling
    // The JWT token will be validated by NextAuth's middleware
    return NextResponse.next()
  },
  {
    callbacks: {
      authorized: ({ token, req }) => {
        // Allow all requests through, let individual routes handle authorization
        return true
      },
    },
  }
)

// Apply middleware to all routes except those that should be public
export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder
     * - api/uploadthing (Uploadthing handles its own auth)
     */
    "/((?!_next/static|_next/image|favicon.ico|.*\\.png$|.*\\.jpg$|.*\\.svg$|.*\\.ico$|api/uploadthing).*)",
  ],
}