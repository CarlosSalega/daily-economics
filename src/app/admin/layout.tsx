"use client";

import type React from "react";

import { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useAuth } from "@/hooks/use-auth";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { LayoutDashboard, FileText, PlusCircle, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

export default function AdminLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	const { user, loading } = useAuth();
	const router = useRouter();
	const pathname = usePathname();

	useEffect(() => {
		if (
			!loading &&
			(!user || (user.role !== "ADMIN" && user.role !== "COLLABORATOR"))
		) {
			router.push("/login");
		}
	}, [user, loading, router]);

	if (loading) {
		return (
			<div className="flex min-h-screen items-center justify-center">
				<Loader2 className="size-8 animate-spin text-primary" />
			</div>
		);
	}

	if (!user || (user.role !== "ADMIN" && user.role !== "COLLABORATOR")) {
		return null;
	}

	const isActive = (path: string) => {
		if (path === "/admin/dashboard") {
			return pathname === path;
		}
		if (path === "/admin/posts/new") {
			return pathname === path;
		}
		if (path === "/admin/posts") {
			return (
				pathname === path ||
				(pathname?.startsWith("/admin/posts") &&
					pathname !== "/admin/posts/new")
			);
		}
		return false;
	};

	return (
		<div className="flex min-h-[calc(100vh-8rem)]">
			{}
			<aside className="w-16 border-r bg-muted/40 px-2 pt-8 md:w-64 md:p-6">
				<nav className="space-y-6">
					<Link href="/admin/dashboard">
						<Button
							variant="ghost"
							className={cn(
								"w-full justify-center h-12 md:justify-start",
								isActive("/admin/dashboard") &&
									"bg-primary/10 text-primary hover:bg-primary/20 hover:text-primary"
							)}
						>
							<LayoutDashboard className="size-5 md:mr-2 md:size-4" />
							<span className="sr-only md:not-sr-only">
								Dashboard
							</span>
						</Button>
					</Link>
					<Link href="/admin/posts">
						<Button
							variant="ghost"
							className={cn(
								"w-full justify-center h-12 md:justify-start",
								isActive("/admin/posts") &&
									"bg-primary/10 text-primary hover:bg-primary/20 hover:text-primary"
							)}
						>
							<FileText className="size-5 md:mr-2 md:size-4" />
							<span className="sr-only md:not-sr-only">
								Posts
							</span>
						</Button>
					</Link>
					<Link href="/admin/posts/new">
						<Button
							variant="ghost"
							className={cn(
								"w-full justify-center h-12 md:justify-start",
								isActive("/admin/posts/new") &&
									"bg-primary/10 text-primary hover:bg-primary/20 hover:text-primary"
							)}
						>
							<PlusCircle className="size-5 md:mr-2 md:size-4" />
							<span className="sr-only md:not-sr-only">
								Nuevo Post
							</span>
						</Button>
					</Link>
				</nav>
			</aside>

			{}
			<main className="min-w-0 flex-1 p-4 md:p-8">{children}</main>
		</div>
	);
}
