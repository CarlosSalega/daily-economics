import { type NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAuth } from "@/lib/auth-middleware";
import { postSchema } from "@/lib/validations";
import { slugify } from "@/lib/utils";
import { checkRateLimit } from "@/lib/rate-limit";

export async function GET(request: NextRequest) {
	try {
		const { searchParams } = new URL(request.url);
		const search = searchParams.get("search");
		const status = searchParams.get("status");
		const slug = searchParams.get("slug");

		const where: any = {};

		if (slug) {
			where.slug = slug;
		}

		if (search) {
			where.OR = [
				{ title: { contains: search, mode: "insensitive" } },
				{ content: { contains: search, mode: "insensitive" } },
			];
		}

		if (status && (status === "DRAFT" || status === "PUBLISHED")) {
			where.status = status;
		}

		const posts = await prisma.post.findMany({
			where,
			include: {
				author: {
					select: {
						id: true,
						name: true,
						email: true,
					},
				},
				images: true,
				_count: {
					select: {
						views: true,
						comments: true,
					},
				},
			},
			orderBy: {
				createdAt: "desc",
			},
		});

		return NextResponse.json({ posts });
	} catch (error) {
		console.error("Error fetching posts:", error);
		return NextResponse.json(
			{ error: "Error al obtener posts" },
			{ status: 500 }
		);
	}
}

export async function POST(request: NextRequest) {
	try {
		const ip = request.headers.get("x-forwarded-for") || "unknown";
		const rateLimit = checkRateLimit(ip, { endpoint: "posts" });

		if (!rateLimit.allowed) {
			return NextResponse.json(
				{
					error: "Demasiados intentos. Por favor, intenta nuevamente más tarde.",
				},
				{ status: 429 }
			);
		}

		const user = await requireAuth(request, ["ADMIN", "COLLABORATOR"]);

		const body = await request.json();
		const { title, content, status, images } = body;

		const validated = postSchema.parse({ title, content, status });

		const slug = slugify(validated.title);

		
		const existingPost = await prisma.post.findUnique({
			where: { slug },
		});

		if (existingPost) {
			return NextResponse.json(
				{ error: "Ya existe un post con ese título" },
				{ status: 400 }
			);
		}

		const post = await prisma.post.create({
			data: {
				title: validated.title,
				slug,
				content: validated.content,
				status: validated.status,
				authorId: user.id,
				images: images?.length
					? {
							create: images.map((url: string) => ({ url })),
					  }
					: undefined,
			},
			include: {
				images: true,
				author: {
					select: {
						id: true,
						name: true,
						email: true,
					},
				},
			},
		});

		return NextResponse.json({ post }, { status: 201 });
	} catch (error) {
		console.error("Error creating post:", error);
		return NextResponse.json(
			{ error: "Error al crear post" },
			{ status: 500 }
		);
	}
}
