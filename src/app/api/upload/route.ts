import { put } from "@vercel/blob";
import { type NextRequest, NextResponse } from "next/server";
import { requireAuth } from "@/lib/auth-middleware";
import { checkRateLimit } from "@/lib/rate-limit";

export async function POST(request: NextRequest) {
	try {
		const ip = request.headers.get("x-forwarded-for") || "unknown";
		const rateLimit = checkRateLimit(ip, { endpoint: "upload" });

		if (!rateLimit.allowed) {
			return NextResponse.json(
				{
					error: "Demasiados intentos de subida. Por favor, intenta nuevamente más tarde.",
				},
				{ status: 429 }
			);
		}

		await requireAuth(request, ["ADMIN", "COLLABORATOR"]);

		const formData = await request.formData();
		const file = formData.get("file") as File;

		if (!file) {
			return NextResponse.json(
				{ error: "No file provided" },
				{ status: 400 }
			);
		}

		
		const blob = await put(file.name, file, {
			access: "public",
		});

		return NextResponse.json({
			url: blob.url,
			filename: file.name,
			size: file.size,
			type: file.type,
		});
	} catch (error) {
		console.error("Upload error:", error);
		return NextResponse.json({ error: "Upload failed" }, { status: 500 });
	}
}
