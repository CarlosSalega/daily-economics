"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { useRouter } from "next/navigation";

interface User {
	id: string;
	email: string;
	name: string | null;
	role: string;
	photo?: string | null;
}

interface AuthContextType {
	user: User | null;
	loading: boolean;
	login: (email: string, password: string) => Promise<void>;
	logout: () => Promise<void>;
	checkAuth: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
	const [user, setUser] = useState<User | null>(null);
	const [loading, setLoading] = useState(true);
	const router = useRouter();

	useEffect(() => {
		checkAuth();
	}, []);

	const checkAuth = async () => {
		try {
			const token = localStorage.getItem("auth_token");
			if (!token) {
				setLoading(false);
				return;
			}

			const res = await fetch("/api/auth/me", {
				headers: {
					Authorization: `Bearer ${token}`,
				},
			});

			if (res.ok) {
				const data = await res.json();
				setUser(data.user);
			} else {
				localStorage.removeItem("auth_token");
				setUser(null);
			}
		} catch (error) {
			console.error("Auth check failed:", error);
			localStorage.removeItem("auth_token");
			setUser(null);
		} finally {
			setLoading(false);
		}
	};

	const login = async (email: string, password: string) => {
		const res = await fetch("/api/auth/login", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ email, password }),
		});

		if (!res.ok) {
			const data = await res.json();
			throw new Error(data.error || "Login failed");
		}

		const data = await res.json();
		localStorage.setItem("auth_token", data.token);
		setUser(data.user);
	};

	const logout = async () => {
		const token = localStorage.getItem("auth_token");
		if (token) {
			try {
				await fetch("/api/auth/logout", {
					method: "POST",
					headers: {
						Authorization: `Bearer ${token}`,
					},
				});
			} catch (error) {
				console.error("Logout error:", error);
			}
		}
		localStorage.removeItem("auth_token");
		setUser(null);
		router.push("/login");
	};

	return (
		<AuthContext.Provider
			value={{ user, loading, login, logout, checkAuth }}
		>
			{children}
		</AuthContext.Provider>
	);
}

export function useAuth() {
	const context = useContext(AuthContext);
	if (context === undefined) {
		throw new Error("useAuth must be used within an AuthProvider");
	}
	return context;
}
