import bcrypt from "bcryptjs";
import { v4 as uuidv4 } from "uuid";
import { prisma } from "./prisma";

const SESSION_DURATION = 30 * 60 * 1000; // 30 MIN

export async function hashPassword(password: string) {
	return bcrypt.hash(password, 10);
}

export async function verifyPassword(password: string, hash: string) {
	return bcrypt.compare(password, hash);
}

export async function createSession(userId: string) {
	const token = uuidv4();
	const expiresAt = new Date(Date.now() + SESSION_DURATION);

	const session = await prisma.session.create({
		data: {
			userId,
			token,
			expiresAt,
		},
	});

	return {
		token: session.token,
		expiresAt: session.expiresAt,
	};
}

export async function validateSession(token: string): Promise<string | null> {
	const session = await prisma.session.findUnique({
		where: { token },
		include: { user: true },
	});

	if (!session) return null;

	if (session.expiresAt < new Date()) {
		await prisma.session.delete({
			where: { id: session.id },
		});
		return null;
	}

	return session.userId;
}

export async function deleteSession(token: string) {
	await prisma.session.delete({
		where: { token },
	});
}

export async function cleanupExpiredSessions() {
	await prisma.session.deleteMany({
		where: {
			expiresAt: { lt: new Date() },
		},
	});
}
