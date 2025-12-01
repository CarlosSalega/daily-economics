"use client";

import Link from "next/link";
import Image from "next/image";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { UserDropdown } from "@/components/user-dropdown";
import { MobileMenu } from "@/components/mobile-menu";

export function Header() {
	const { user, logout } = useAuth();

	return (
		<header className="border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60">
			<div className="flex h-20 items-center justify-between px-4">
				<Link href="/" className="text-2xl font-bold tracking-tight">
					<Image
						className="rounded-lg size-14"
						src="/logo.webp"
						alt="Logo"
						width={80}
						height={80}
					/>
				</Link>

				<nav className="flex items-center gap-6">
					{user ? (
						<UserDropdown />
					) : (
						<>
							<div className="hidden md:flex items-center gap-6">
								<Link
									href="/blog"
									className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
								>
									Blog
								</Link>
								<Link
									href="/contacto"
									className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
								>
									Contacto
								</Link>
								<Link href="/login">
									<Button size="sm" className="h-10">
										Iniciar Sesión
									</Button>
								</Link>
							</div>
							<MobileMenu />
						</>
					)}
				</nav>
			</div>
		</header>
	);
}
