import { type NextRequest, NextResponse } from "next/server";
import { requireAuth } from "@/lib/auth-middleware";
import { profileUpdateSchema } from "@/lib/validations";
import { prisma } from "@/lib/prisma";

export async function GET(request: NextRequest) {
	try {
		const user = await requireAuth(request);

		const profile = await prisma.user.findUnique({
			where: { id: user.id },
			select: {
				id: true,
				email: true,
				name: true,
				role: true,
				photo: true,
				country: true,
				preferredTopics: true,
				notificationsEnabled: true,
				createdAt: true,
			},
		});

		if (!profile) {
			return NextResponse.json(
				{ error: "Usuario no encontrado" },
				{ status: 404 }
			);
		}

		
		const profileData = {
			...profile,
			preferredTopics: profile.preferredTopics
				? JSON.parse(profile.preferredTopics)
				: [],
		};

		return NextResponse.json({ profile: profileData });
	} catch (error) {
		console.error("Error fetching profile:", error);
		return NextResponse.json(
			{ error: "Error al obtener perfil" },
			{ status: 500 }
		);
	}
}

export async function PUT(request: NextRequest) {
	try {
		const user = await requireAuth(request);

		const body = await request.json();
		const validated = profileUpdateSchema.parse(body);

		
		const updateData: any = {};

		if (validated.name !== undefined) updateData.name = validated.name;
		if (validated.photo !== undefined) updateData.photo = validated.photo;
		if (validated.country !== undefined)
			updateData.country = validated.country;
		if (validated.notificationsEnabled !== undefined) {
			updateData.notificationsEnabled = validated.notificationsEnabled;
		}
		if (validated.preferredTopics !== undefined) {
			updateData.preferredTopics = validated.preferredTopics
				? JSON.stringify(validated.preferredTopics)
				: null;
		}

		const updatedUser = await prisma.user.update({
			where: { id: user.id },
			data: updateData,
			select: {
				id: true,
				email: true,
				name: true,
				role: true,
				photo: true,
				country: true,
				preferredTopics: true,
				notificationsEnabled: true,
				createdAt: true,
			},
		});

		
		const profileData = {
			...updatedUser,
			preferredTopics: updatedUser.preferredTopics
				? JSON.parse(updatedUser.preferredTopics)
				: [],
		};

		return NextResponse.json({ profile: profileData });
	} catch (error: any) {
		console.error("Error updating profile:", error);

		
		if (error.name === "ZodError") {
			return NextResponse.json(
				{ error: error.errors[0]?.message || "Datos inválidos" },
				{ status: 400 }
			);
		}

		return NextResponse.json(
			{ error: "Error al actualizar perfil" },
			{ status: 500 }
		);
	}
}
