import { type NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAuth } from "@/lib/auth-middleware";
import { commentSchema } from "@/lib/validations";
import { checkRateLimit } from "@/lib/rate-limit";

export async function POST(request: NextRequest) {
	try {
		const ip = request.headers.get("x-forwarded-for") || "unknown";
		const rateLimit = checkRateLimit(ip, { endpoint: "comments" });

		if (!rateLimit.allowed) {
			return NextResponse.json(
				{
					error: "Demasiados intentos. Por favor, intenta nuevamente en unos minutos.",
				},
				{ status: 429 }
			);
		}

		const user = await requireAuth(request);

		const body = await request.json();
		const validated = commentSchema.parse(body);

		const comment = await prisma.comment.create({
			data: {
				content: validated.content,
				postId: validated.postId,
				authorId: user.id,
			},
			include: {
				author: {
					select: {
						id: true,
						name: true,
						email: true,
					},
				},
			},
		});

		return NextResponse.json({ comment }, { status: 201 });
	} catch (error) {
		console.error("Error creating comment:", error);
		return NextResponse.json(
			{ error: "Error al crear comentario" },
			{ status: 500 }
		);
	}
}
