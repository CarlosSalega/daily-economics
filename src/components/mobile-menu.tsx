"use client";

import { useState } from "react";
import Link from "next/link";
import { useAuth } from "@/hooks/use-auth";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Menu, X, Home, FileText, Mail, LogIn } from "lucide-react";

export function MobileMenu() {
	const { user } = useAuth();
	const [open, setOpen] = useState(false);

	return (
		<DropdownMenu open={open} onOpenChange={setOpen}>
			<DropdownMenuTrigger asChild>
				<Button variant="ghost" size="icon" className="md:hidden">
					{open ? (
						<X className="size-6" />
					) : (
						<Menu className="size-6" />
					)}
				</Button>
			</DropdownMenuTrigger>
			<DropdownMenuContent align="end" className="w-56">
				<DropdownMenuItem asChild>
					<Link href="/" className="cursor-pointer w-full">
						<Home className="mr-2 size-4" />
						<span>Inicio</span>
					</Link>
				</DropdownMenuItem>
				<DropdownMenuItem asChild>
					<Link href="/blog" className="cursor-pointer w-full">
						<FileText className="mr-2 size-4" />
						<span>Blog</span>
					</Link>
				</DropdownMenuItem>
				<DropdownMenuItem asChild>
					<Link href="/contacto" className="cursor-pointer w-full">
						<Mail className="mr-2 size-4" />
						<span>Contacto</span>
					</Link>
				</DropdownMenuItem>

				{!user && (
					<>
						<DropdownMenuSeparator />
						<DropdownMenuItem asChild>
							<Link
								href="/login"
								className="cursor-pointer w-full"
							>
								<LogIn className="mr-2 size-4" />
								<span>Iniciar Sesión</span>
							</Link>
						</DropdownMenuItem>
					</>
				)}
			</DropdownMenuContent>
		</DropdownMenu>
	);
}
