import { type NextRequest, NextResponse } from "next/server";
import { validateSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(request: NextRequest) {
	try {
		const authHeader = request.headers.get("authorization");

		if (!authHeader?.startsWith("Bearer ")) {
			return NextResponse.json(
				{ error: "No autorizado" },
				{ status: 401 }
			);
		}

		const token = authHeader.substring(7);
		const userId = await validateSession(token);

		if (!userId) {
			return NextResponse.json(
				{ error: "Sesión inválida o expirada" },
				{ status: 401 }
			);
		}

		const user = await prisma.user.findUnique({
			where: { id: userId },
			select: {
				id: true,
				email: true,
				name: true,
				role: true,
				photo: true,
			},
		});

		if (!user) {
			return NextResponse.json(
				{ error: "Usuario no encontrado" },
				{ status: 404 }
			);
		}

		return NextResponse.json({ user });
	} catch (error) {
		console.error("Auth check error:", error);
		return NextResponse.json(
			{ error: "Error al verificar autenticación" },
			{ status: 500 }
		);
	}
}
