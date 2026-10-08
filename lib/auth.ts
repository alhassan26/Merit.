import { PrismaAdapter } from "@auth/prisma-adapter"
import CredentialsProvider from "next-auth/providers/credentials"
import GoogleProvider from "next-auth/providers/google"
import GitHubProvider from "next-auth/providers/github"
import bcrypt from "bcrypt"
import prisma from "@/lib/prisma"
import { isAdminEmail } from "@/lib/roles"

const providers: any[] = [
  // Credentials Provider (Email/Password)
  CredentialsProvider({
    name: "credentials",
    credentials: {
      email: { label: "Email", type: "email" },
      password: { label: "Password", type: "password" }
    },
    async authorize(credentials) {
      if (!credentials?.email || !credentials?.password) {
        throw new Error("Email and password are required")
      }

      const email = String(credentials.email).trim().toLowerCase()
      const user = await prisma.user.findFirst({ where: { email } })

      if (!user) {
        throw new Error("No account found with that email")
      }

      if (!user.password) {
        throw new Error("This account has no password set. Register again with the same email to set one.")
      }

      const isValid = await bcrypt.compare(String(credentials.password), user.password)
      if (!isValid) {
        throw new Error("Incorrect password")
      }

      return {
        id: user.id,
        email: user.email,
        name: user.name,
        image: user.image,
        role: user.role,
        isPlus: user.isPlus,
      }
    }
  })
]

// OAuth providers are only enabled when credentials are configured, otherwise
// NextAuth would throw on startup with empty client ids.
if (process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET) {
  providers.push(
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    })
  )
}
if (process.env.GITHUB_CLIENT_ID && process.env.GITHUB_CLIENT_SECRET) {
  providers.push(
    GitHubProvider({
      clientId: process.env.GITHUB_CLIENT_ID,
      clientSecret: process.env.GITHUB_CLIENT_SECRET,
    })
  )
}

export const authOptions = {
  adapter: PrismaAdapter(prisma),
  providers,
  callbacks: {
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.sub as string
        session.user.role = token.role || "user"
        session.user.isPlus = Boolean(token.isPlus)
      }
      return session
    },
    async jwt({ token, user, trigger, account, profile, isNewUser }) {
      if (user) {
        token.sub = user.id
        token.role = (user as any).role || "user"
        token.isPlus = Boolean((user as any).isPlus)
      }

      // Refresh role/membership/profile when the client calls update().
      if (trigger === "update" && token.sub) {
        const dbUser = await prisma.user.findUnique({ where: { id: token.sub } })
        if (dbUser) {
          token.name = dbUser.name
          token.picture = dbUser.image
          token.role = dbUser.role
          token.isPlus = dbUser.isPlus
        }
      }

      // Any email in ADMIN_EMAILS is always treated as an admin.
      if (isAdminEmail(token.email as string)) {
        token.role = "admin"
      }

      return token
    },
    async signIn({ user }) {
      // Promote configured admin emails to the admin role on sign in, and make
      // sure OAuth users exist in our own User table.
      try {
        const email = user?.email?.toLowerCase()
        if (!email) return true

        const existingUser = await prisma.user.findFirst({ where: { email } })

        if (!existingUser) {
          await prisma.user.create({
            data: {
              id: user.id || `user-${Date.now()}`,
              email,
              name: user.name || "",
              image: user.image || "",
              cart: {},
            },
          })
        } else if (isAdminEmail(email) && existingUser.role !== "admin") {
          await prisma.user.update({
            where: { id: existingUser.id },
            data: { role: "admin" },
          })
        }
      } catch (error) {
        console.error("signIn callback error:", error)
      }
      return true
    }
  },
  session: {
    strategy: "jwt" as const,
  },
  pages: {
    signIn: "/login",
    error: "/login",
  },
  secret: process.env.NEXTAUTH_SECRET,
}
