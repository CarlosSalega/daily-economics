"use client";

import type React from "react";

import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Switch } from "@/components/ui/switch";
import { Checkbox } from "@/components/ui/checkbox";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, Camera, User } from "lucide-react";

const AVAILABLE_TOPICS = [
	"Inflación",
	"Mercados",
	"Política Monetaria",
	"Inversiones",
	"Criptomonedas",
	"Finanzas Personales",
	"Economía Internacional",
];

const COUNTRIES = [
	"Argentina",
	"Chile",
	"Uruguay",
	"Paraguay",
	"Brasil",
	"México",
	"Colombia",
	"Perú",
	"España",
	"Otro",
];

export default function ProfilePage() {
	const { user } = useAuth();
	const router = useRouter();
	const fileInputRef = useRef<HTMLInputElement>(null);

	const [loading, setLoading] = useState(true);
	const [saving, setSaving] = useState(false);
	const [editing, setEditing] = useState(false);
	const [error, setError] = useState("");
	const [success, setSuccess] = useState("");

	
	const [name, setName] = useState("");
	const [email, setEmail] = useState("");
	const [photo, setPhoto] = useState<string | null>(null);
	const [country, setCountry] = useState<string | null>(null);
	const [preferredTopics, setPreferredTopics] = useState<string[]>([]);
	const [notificationsEnabled, setNotificationsEnabled] = useState(true);

	
	const [uploadingPhoto, setUploadingPhoto] = useState(false);
	const [photoFile, setPhotoFile] = useState<File | null>(null);
	const [photoPreview, setPhotoPreview] = useState<string | null>(null);

	useEffect(() => {
		if (!user) {
			router.push("/login");
			return;
		}
		fetchProfile();
	}, [user]);

	const fetchProfile = async () => {
		try {
			const token = localStorage.getItem("auth_token");
			const res = await fetch("/api/user/profile", {
				headers: {
					Authorization: `Bearer ${token}`,
				},
			});

			if (res.ok) {
				const data = await res.json();
				const profile = data.profile;

				setName(profile.name || "");
				setEmail(profile.email);
				setPhoto(profile.photo);
				setCountry(profile.country);
				setPreferredTopics(profile.preferredTopics || []);
				setNotificationsEnabled(profile.notificationsEnabled);
			}
		} catch (error) {
			console.error("Error fetching profile:", error);
			setError("Error al cargar el perfil");
		} finally {
			setLoading(false);
		}
	};

	const handlePhotoSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
		const file = e.target.files?.[0];
		if (!file) return;

		
		if (!file.type.startsWith("image/")) {
			setError("Por favor seleccioná una imagen");
			return;
		}

		
		if (file.size > 5 * 1024 * 1024) {
			setError("La imagen no puede superar los 5MB");
			return;
		}

		setPhotoFile(file);
		setPhotoPreview(URL.createObjectURL(file));
		setError("");
	};

	const uploadPhoto = async (): Promise<string | null> => {
		if (!photoFile) return photo;

		setUploadingPhoto(true);
		try {
			const token = localStorage.getItem("auth_token");
			const formData = new FormData();
			formData.append("file", photoFile);

			const res = await fetch("/api/upload", {
				method: "POST",
				headers: {
					Authorization: `Bearer ${token}`,
				},
				body: formData,
			});

			if (res.ok) {
				const data = await res.json();
				return data.url;
			} else {
				throw new Error("Error al subir la foto");
			}
		} catch (error) {
			console.error("Photo upload error:", error);
			setError("Error al subir la foto de perfil");
			return null;
		} finally {
			setUploadingPhoto(false);
		}
	};

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setError("");
		setSuccess("");
		setSaving(true);

		try {
			
			let photoUrl = photo;
			if (photoFile) {
				photoUrl = await uploadPhoto();
				if (!photoUrl && photoFile) {
					
					setSaving(false);
					return;
				}
			}

			const token = localStorage.getItem("auth_token");
			const res = await fetch("/api/user/profile", {
				method: "PUT",
				headers: {
					"Content-Type": "application/json",
					Authorization: `Bearer ${token}`,
				},
				body: JSON.stringify({
					name,
					photo: photoUrl,
					country,
					preferredTopics,
					notificationsEnabled,
				}),
			});

			const data = await res.json();

			if (!res.ok) {
				throw new Error(data.error || "Error al actualizar perfil");
			}

			setPhoto(data.profile.photo);
			setPhotoFile(null);
			setPhotoPreview(null);
			setSuccess("Perfil actualizado correctamente");
			setEditing(false);

			
			setTimeout(() => setSuccess(""), 3000);
		} catch (err: any) {
			setError(err.message || "Error al actualizar perfil");
		} finally {
			setSaving(false);
		}
	};

	const toggleTopic = (topic: string) => {
		setPreferredTopics((prev) =>
			prev.includes(topic)
				? prev.filter((t) => t !== topic)
				: [...prev, topic]
		);
	};

	if (loading) {
		return (
			<div className="container mx-auto flex min-h-[60vh] items-center justify-center px-4">
				<Loader2 className="size-8 animate-spin text-primary" />
			</div>
		);
	}

	const displayPhoto = photoPreview || photo;

	return (
		<div className="container mx-auto px-4 py-12">
			<div className="mx-auto max-w-2xl">
				<h1 className="mb-8 text-3xl font-bold">Mi Perfil</h1>

				<form onSubmit={handleSubmit} className="space-y-6">
					{error && (
						<Alert variant="destructive">
							<AlertDescription>{error}</AlertDescription>
						</Alert>
					)}

					{success && (
						<Alert className="border-green-500 bg-green-50 text-green-900">
							<AlertDescription>{success}</AlertDescription>
						</Alert>
					)}

					{}
					<Card>
						<CardHeader>
							<CardTitle>Foto de perfil</CardTitle>
						</CardHeader>
						<CardContent className="flex flex-col items-center gap-4">
							<div className="relative">
								{displayPhoto ? (
									<img
										src={displayPhoto}
										alt="Foto de perfil"
										className="size-32 rounded-full object-cover"
									/>
								) : (
									<div className="flex size-32 items-center justify-center rounded-full bg-muted">
										<User className="size-16 text-muted-foreground" />
									</div>
								)}
								{editing && (
									<button
										type="button"
										onClick={() =>
											fileInputRef.current?.click()
										}
										className="absolute bottom-0 right-0 flex size-10 items-center justify-center rounded-full bg-primary text-primary-foreground hover:bg-primary/90"
									>
										<Camera className="size-5" />
									</button>
								)}
							</div>
							<input
								ref={fileInputRef}
								type="file"
								accept="image/*"
								className="hidden"
								onChange={handlePhotoSelect}
								disabled={!editing}
							/>
							{editing && (
								<p className="text-xs text-muted-foreground">
									Hacé click en el ícono para cambiar tu foto
								</p>
							)}
						</CardContent>
					</Card>

					{}
					<Card>
						<CardHeader>
							<CardTitle>Información básica</CardTitle>
						</CardHeader>
						<CardContent className="space-y-4">
							<div>
								<Label htmlFor="name">Nombre</Label>
								<Input
									id="name"
									value={name}
									onChange={(e) => setName(e.target.value)}
									disabled={!editing}
									className="mt-1"
									required
								/>
							</div>

							<div>
								<Label htmlFor="email">Email</Label>
								<Input
									id="email"
									value={email}
									disabled
									className="mt-1 bg-muted"
								/>
								<p className="mt-1 text-xs text-muted-foreground">
									El email no se puede modificar
								</p>
							</div>

							<div>
								<Label htmlFor="country">País</Label>
								<Select
									value={country || ""}
									onValueChange={setCountry}
									disabled={!editing}
								>
									<SelectTrigger className="mt-1">
										<SelectValue placeholder="Seleccioná tu país" />
									</SelectTrigger>
									<SelectContent>
										{COUNTRIES.map((c) => (
											<SelectItem key={c} value={c}>
												{c}
											</SelectItem>
										))}
									</SelectContent>
								</Select>
							</div>
						</CardContent>
					</Card>

					{}
					<Card>
						<CardHeader>
							<CardTitle>Temas de interés</CardTitle>
						</CardHeader>
						<CardContent>
							<div className="space-y-3">
								{AVAILABLE_TOPICS.map((topic) => (
									<div
										key={topic}
										className="flex items-center space-x-2"
									>
										<Checkbox
											id={topic}
											checked={preferredTopics.includes(
												topic
											)}
											onCheckedChange={() =>
												toggleTopic(topic)
											}
											disabled={!editing}
										/>
										<label
											htmlFor={topic}
											className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
										>
											{topic}
										</label>
									</div>
								))}
							</div>
						</CardContent>
					</Card>

					{}
					<Card>
						<CardHeader>
							<CardTitle>Notificaciones</CardTitle>
						</CardHeader>
						<CardContent>
							<div className="flex items-center justify-between">
								<div className="space-y-0.5">
									<Label htmlFor="notifications">
										Recibir notificaciones por email
									</Label>
									<p className="text-sm text-muted-foreground">
										Te avisaremos sobre nuevos artículos y
										actualizaciones
									</p>
								</div>
								<Switch
									id="notifications"
									checked={notificationsEnabled}
									onCheckedChange={setNotificationsEnabled}
									disabled={!editing}
								/>
							</div>
						</CardContent>
					</Card>

					{}
					<div className="flex gap-4">
						{editing ? (
							<>
								<Button
									type="submit"
									disabled={saving || uploadingPhoto}
								>
									{saving || uploadingPhoto ? (
										<>
											<Loader2 className="mr-2 size-4 animate-spin" />
											{uploadingPhoto
												? "Subiendo foto..."
												: "Guardando..."}
										</>
									) : (
										"Guardar cambios"
									)}
								</Button>
								<Button
									type="button"
									variant="outline"
									onClick={() => {
										setEditing(false);
										setPhotoFile(null);
										setPhotoPreview(null);
										fetchProfile();
									}}
									disabled={saving || uploadingPhoto}
								>
									Cancelar
								</Button>
							</>
						) : (
							<Button
								type="button"
								onClick={() => setEditing(true)}
							>
								Editar perfil
							</Button>
						)}
					</div>
				</form>
			</div>
		</div>
	);
}
