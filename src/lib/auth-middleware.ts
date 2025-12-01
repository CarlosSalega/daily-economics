import type { NextRequest } from "next/server"
import { validateSession } from "./auth"
import { prisma } from "./prisma"

export async function requireAuth(request: NextRequest, allowedRoles?: ("ADMIN" | "COLLABORATOR" | "USER")[]) {
  const authHeader = request.headers.get("authorization")

  if (!authHeader?.startsWith("Bearer ")) {
    throw new Error("Missing or invalid authorization header")
  }

  const token = authHeader.substring(7)
  const userId = await validateSession(token)

  if (!userId) {
    throw new Error("Invalid or expired session")
  }

  const user = await prisma.user.findUnique({ where: { id: userId } })
  if (!user) throw new Error("User not found")

  if (allowedRoles && !allowedRoles.includes(user.role as any)) {
    throw new Error("Forbidden")
  }

  return user
}
