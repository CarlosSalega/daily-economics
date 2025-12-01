import { z } from "zod";

export const loginSchema = z.object({
	email: z.string().email("Email inválido"),
	password: z
		.string()
		.min(6, "La contraseña debe tener al menos 6 caracteres"),
});

export const registerSchema = z.object({
	name: z.string().min(2, "El nombre debe tener al menos 2 caracteres"),
	email: z.string().email("Email inválido"),
	password: z
		.string()
		.min(6, "La contraseña debe tener al menos 6 caracteres"),
});

export const profileUpdateSchema = z.object({
	name: z
		.string()
		.min(2, "El nombre debe tener al menos 2 caracteres")
		.optional(),
	photo: z.string().url("URL de foto inválida").optional().nullable(),
	country: z.string().optional().nullable(),
	preferredTopics: z.array(z.string()).optional().nullable(),
	notificationsEnabled: z.boolean().optional(),
});

export const postSchema = z.object({
	title: z.string().min(1, "El título es requerido"),
	content: z
		.string()
		.min(10, "El contenido debe tener al menos 10 caracteres"),
	status: z.enum(["DRAFT", "PUBLISHED"]),
});

export const commentSchema = z.object({
	content: z.string().min(1, "El comentario no puede estar vacío"),
	postId: z.string(),
});
