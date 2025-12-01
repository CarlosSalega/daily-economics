"use client";

import type React from "react";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Loader2 } from "lucide-react";
import { loginSchema } from "@/lib/validations";
import { useToast } from "@/hooks/use-toast";

export default function LoginPage() {
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [errors, setErrors] = useState<{ email?: string; password?: string }>(
		{}
	);
	const [serverError, setServerError] = useState("");
	const [loading, setLoading] = useState(false);
	const { login } = useAuth();
	const router = useRouter();
	const { toast } = useToast();

	const validateField = (field: "email" | "password", value: string) => {
		try {
			if (field === "email") {
				loginSchema.shape.email.parse(value);
				setErrors((prev) => ({ ...prev, email: undefined }));
			} else {
				loginSchema.shape.password.parse(value);
				setErrors((prev) => ({ ...prev, password: undefined }));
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
			loginSchema.parse({ email, password });
		} catch (error: any) {
			const fieldErrors: { email?: string; password?: string } = {};
			error.errors.forEach((err: any) => {
				fieldErrors[err.path[0] as "email" | "password"] = err.message;
			});
			setErrors(fieldErrors);
			return;
		}

		setLoading(true);

		try {
			await login(email, password);
			toast({
				title: "¡Bienvenido!",
				description: "Has iniciado sesión correctamente.",
				variant: "default",
			});
			router.push("/admin/dashboard");
		} catch (err: any) {
			const errorMessage = err.message || "Error al iniciar sesión";
			setServerError(errorMessage);
			toast({
				title: "Error al iniciar sesión",
				description: errorMessage,
				variant: "destructive",
			});
		} finally {
			setLoading(false);
		}
	};

	return (
		<div className="flex min-h-[calc(100vh-8rem)] items-center justify-center px-4 py-12">
			<div className="w-full max-w-md space-y-8">
				<div className="text-center">
					<h1 className="text-3xl font-bold tracking-tight">
						Iniciar sesión
					</h1>
					<p className="mt-2 text-muted-foreground">
						Ingresá a tu cuenta para continuar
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
					</div>

					<Button
						type="submit"
						className="h-14 w-full text-lg"
						disabled={
							loading || !!errors.email || !!errors.password
						}
					>
						{loading ? (
							<>
								<Loader2 className="mr-2 size-4 animate-spin" />
								Ingresando...
							</>
						) : (
							"Ingresar"
						)}
					</Button>
				</form>

				<div className="space-y-4 text-center text-sm">
					<p className="text-muted-foreground">
						¿No tenés cuenta?{" "}
						<Link
							href="/register"
							className="font-medium text-primary hover:underline"
						>
							Registrate
						</Link>
					</p>

					<p className="text-muted-foreground">
						Credenciales de prueba: <br />
						<span className="font-mono">
							admin@blog.com / admin123
						</span>
					</p>
				</div>
			</div>
		</div>
	);
}
