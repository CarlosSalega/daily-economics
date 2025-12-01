"use client";

import type React from "react";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Loader2 } from "lucide-react";
import { registerSchema } from "@/lib/validations";
import { z } from "zod";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/use-auth";

const registerWithConfirmSchema = registerSchema
	.extend({
		confirmPassword: z.string(),
	})
	.refine((data) => data.password === data.confirmPassword, {
		message: "Las contraseñas no coinciden",
		path: ["confirmPassword"],
	});

export default function RegisterPage() {
	const [name, setName] = useState("");
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [confirmPassword, setConfirmPassword] = useState("");
	const [errors, setErrors] = useState<{
		name?: string;
		email?: string;
		password?: string;
		confirmPassword?: string;
	}>({});
	const [serverError, setServerError] = useState("");
	const [loading, setLoading] = useState(false);
	const router = useRouter();
	const { toast } = useToast();
	const { checkAuth } = useAuth();

	const validateField = (
		field: "name" | "email" | "password" | "confirmPassword",
		value: string
	) => {
		try {
			if (field === "name") {
				registerSchema.shape.name.parse(value);
				setErrors((prev) => ({ ...prev, name: undefined }));
			} else if (field === "email") {
				registerSchema.shape.email.parse(value);
				setErrors((prev) => ({ ...prev, email: undefined }));
			} else if (field === "password") {
				registerSchema.shape.password.parse(value);
				setErrors((prev) => ({ ...prev, password: undefined }));
			} else if (field === "confirmPassword") {
				if (value !== password) {
					setErrors((prev) => ({
						...prev,
						confirmPassword: "Las contraseñas no coinciden",
					}));
				} else {
					setErrors((prev) => ({
						...prev,
						confirmPassword: undefined,
					}));
				}
			}
		} catch (error: any) {
			setErrors((prev) => ({
				...prev,
				[field]: error.errors[0]?.message,
			}));
		}
	};

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setServerError("");
		setErrors({});

		
		try {
			registerWithConfirmSchema.parse({
				name,
				email,
				password,
				confirmPassword,
			});
		} catch (error: any) {
			const fieldErrors: {
				name?: string;
				email?: string;
				password?: string;
				confirmPassword?: string;
			} = {};
			error.errors.forEach((err: any) => {
				fieldErrors[err.path[0] as keyof typeof fieldErrors] =
					err.message;
			});
			setErrors(fieldErrors);
			return;
		}

		setLoading(true);

		try {
			const res = await fetch("/api/auth/register", {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify({
					name,
					email,
					password,
				}),
			});

			const data = await res.json();

			if (!res.ok) {
				throw new Error(data.error || "Error al registrarse");
			}

			
			localStorage.setItem("auth_token", data.token);
			await checkAuth();
			toast({
				title: "¡Cuenta creada!",
				description: "Tu cuenta ha sido creada exitosamente.",
				variant: "default",
			});
			router.push("/blog");
		} catch (err: any) {
			const errorMessage = err.message || "Error al registrarse";
			setServerError(errorMessage);
			toast({
				title: "Error al registrarse",
				description: errorMessage,
				variant: "destructive",
			});
		} finally {
			setLoading(false);
		}
	};

	const hasErrors = !!(
		errors.name ||
		errors.email ||
		errors.password ||
		errors.confirmPassword
	);

	return (
		<div className="flex min-h-[calc(100vh-8rem)] items-center justify-center px-4 py-12">
			<div className="w-full max-w-md space-y-8">
				<div className="text-center">
					<h1 className="text-3xl font-bold tracking-tight">
						Crear cuenta
					</h1>
					<p className="mt-2 text-muted-foreground">
						Registrate para acceder a todas las funcionalidades
					</p>
				</div>

				<form onSubmit={handleSubmit} className="mt-8 space-y-6">
					{serverError && (
						<Alert variant="destructive">
							<AlertDescription>{serverError}</AlertDescription>
						</Alert>
					)}

					<div className="space-y-5">
						<div>
							<Label htmlFor="name">Nombre</Label>
							<Input
								id="name"
								type="text"
								placeholder="Tu nombre"
								value={name}
								onChange={(e) => {
									setName(e.target.value);
									validateField("name", e.target.value);
								}}
								onBlur={() => validateField("name", name)}
								className={`mt-1 h-14 text-lg ${
									errors.name ? "border-destructive" : ""
								}`}
							/>
							<div className="mt-1 min-h-[20px]">
								{errors.name && (
									<p className="text-sm text-destructive">
										{errors.name}
									</p>
								)}
							</div>
						</div>

						<div>
							<Label htmlFor="email">Email</Label>
							<Input
								id="email"
								type="email"
								placeholder="tu@email.com"
								value={email}
								onChange={(e) => {
									setEmail(e.target.value);
									validateField("email", e.target.value);
								}}
								onBlur={() => validateField("email", email)}
								className={`mt-1 h-14 text-lg ${
									errors.email ? "border-destructive" : ""
								}`}
							/>
							<div className="mt-1 min-h-[20px]">
								{errors.email && (
									<p className="text-sm text-destructive">
										{errors.email}
									</p>
								)}
							</div>
						</div>

						<div>
							<Label htmlFor="password">Contraseña</Label>
							<Input
								id="password"
								type="password"
								placeholder="••••••••"
								value={password}
								onChange={(e) => {
									setPassword(e.target.value);
									validateField("password", e.target.value);
									
									if (confirmPassword) {
										validateField(
											"confirmPassword",
											confirmPassword
										);
									}
								}}
								onBlur={() =>
									validateField("password", password)
								}
								className={`mt-1 h-14 text-lg ${
									errors.password ? "border-destructive" : ""
								}`}
							/>
							<div className="mt-1 min-h-[20px]">
								{errors.password && (
									<p className="text-sm text-destructive">
										{errors.password}
									</p>
								)}
							</div>
						</div>

						<div>
							<Label htmlFor="confirmPassword">
								Confirmar contraseña
							</Label>
							<Input
								id="confirmPassword"
								type="password"
								placeholder="••••••••"
								value={confirmPassword}
								onChange={(e) => {
									setConfirmPassword(e.target.value);
									validateField(
										"confirmPassword",
										e.target.value
									);
								}}
								onBlur={() =>
									validateField(
										"confirmPassword",
										confirmPassword
									)
								}
								className={`mt-1 h-14 text-lg ${
									errors.confirmPassword
										? "border-destructive"
										: ""
								}`}
							/>
							<div className="mt-1 min-h-[20px]">
								{errors.confirmPassword && (
									<p className="text-sm text-destructive">
										{errors.confirmPassword}
									</p>
								)}
							</div>
						</div>
					</div>

					<Button
						type="submit"
						className="h-14 w-full text-lg"
						disabled={loading || hasErrors}
					>
						{loading ? (
							<>
								<Loader2 className="mr-2 size-4 animate-spin" />
								Registrando...
							</>
						) : (
							"Registrarse"
						)}
					</Button>
				</form>

				<div className="text-center text-sm">
					<p className="text-muted-foreground">
						¿Ya tenés cuenta?{" "}
						<Link
							href="/login"
							className="font-medium text-primary hover:underline"
						>
							Iniciá sesión
						</Link>
					</p>
				</div>
			</div>
		</div>
	);
}
