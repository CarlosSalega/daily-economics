import { type NextRequest, NextResponse } from "next/server";
import { loginSchema } from "@/lib/validations";
import { verifyPassword, createSession } from "@/lib/auth";
import { checkRateLimit } from "@/lib/rate-limit";
import { prisma } from "@/lib/prisma";

export async function POST(request: NextRequest) {
	try {
		const ip = request.headers.get("x-forwarded-for") || "unknown";
		const rateLimit = checkRateLimit(ip);

		if (!rateLimit.allowed) {
			return NextResponse.json(
				{
					error: "Demasiados intentos de inicio de sesión (máximo 3). Por favor, intenta nuevamente en 15 minutos.",
				},
				{ status: 429 }
			);
		}

		const body = await request.json();
		const { email, password } = loginSchema.parse(body);

		const user = await prisma.user.findUnique({
			where: { email },
		});

		if (!user) {
			return NextResponse.json(
				{ error: "Credenciales inválidas" },
				{ status: 401 }
			);
		}

		const isValid = await verifyPassword(password, user.passwordHash);

		if (!isValid) {
			return NextResponse.json(
				{ error: "Credenciales inválidas" },
				{ status: 401 }
			);
		}

		const session = await createSession(user.id);

		return NextResponse.json({
			token: session.token,
			user: {
				id: user.id,
				email: user.email,
				name: user.name,
				role: user.role,
				photo: user.photo,
			},
		});
	} catch (error) {
		console.error("Login error:", error);
		return NextResponse.json(
			{ error: "Error al iniciar sesión" },
			{ status: 500 }
		);
	}
}
