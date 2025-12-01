import { type NextRequest, NextResponse } from "next/server";
import { registerSchema } from "@/lib/validations";
import { hashPassword, createSession } from "@/lib/auth";
import { checkRateLimit } from "@/lib/rate-limit";
import { prisma } from "@/lib/prisma";

export async function POST(request: NextRequest) {
	try {
		const ip = request.headers.get("x-forwarded-for") || "unknown";
		const rateLimit = checkRateLimit(ip, { endpoint: "register" });

		if (!rateLimit.allowed) {
			return NextResponse.json(
				{
					error: "Demasiados intentos de registro. Por favor, intenta nuevamente en 15 minutos.",
				},
				{ status: 429 }
			);
		}

		const body = await request.json();
		const { name, email, password } = registerSchema.parse(body);

		
		const existingUser = await prisma.user.findUnique({
			where: { email },
		});

		if (existingUser) {
			return NextResponse.json(
				{ error: "Este email ya está registrado" },
				{ status: 400 }
			);
		}

		
		const passwordHash = await hashPassword(password);

		const user = await prisma.user.create({
			data: {
				email,
				passwordHash,
				name,
				role: "USER",
			},
		});

		
		const session = await createSession(user.id);

		return NextResponse.json(
			{
				token: session.token,
				user: {
					id: user.id,
					email: user.email,
					name: user.name,
					role: user.role,
				},
			},
			{ status: 201 }
		);
	} catch (error: any) {
		console.error("Registration error:", error);

		
		if (error.name === "ZodError") {
			return NextResponse.json(
				{ error: error.errors[0]?.message || "Datos inválidos" },
				{ status: 400 }
			);
		}

		return NextResponse.json(
			{ error: "Error al registrar usuario" },
			{ status: 500 }
		);
	}
}
