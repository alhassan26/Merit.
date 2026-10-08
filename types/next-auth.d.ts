import type { DefaultSession } from "next-auth"

declare module "next-auth" {
  interface Session {
    user: {
      id: string
      role: string
      isPlus: boolean
    } & DefaultSession["user"]
  }

  interface User {
    role?: string
    isPlus?: boolean
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    role?: string
    isPlus?: boolean
  }
}
