"use client";

import Link from "next/link";
import { useAuth } from "@/hooks/use-auth";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { User, LayoutDashboard, LogOut, Settings } from "lucide-react";

export function UserDropdown() {
	const { user, logout } = useAuth();

	if (!user) return null;

	const initials = user.name
		? user.name
				.split(" ")
				.map((n) => n[0])
				.join("")
				.toUpperCase()
				.slice(0, 2)
		: "U";

	return (
		<DropdownMenu>
			<DropdownMenuTrigger asChild>
				<Button
					variant="ghost"
					className="relative size-10 rounded-full"
				>
					<Avatar className="size-10 hover:text-primary hover:ring-1 hover:ring-border">
						<AvatarImage
							src={user.photo}
							alt={user.name || "User"}
						/>
						<AvatarFallback>{initials}</AvatarFallback>
					</Avatar>
				</Button>
			</DropdownMenuTrigger>
			<DropdownMenuContent className="w-56" align="end" forceMount>
				<DropdownMenuLabel className="font-normal">
					<div className="flex flex-col space-y-1">
						<p className="text-sm font-medium leading-none">
							{user.name}
						</p>
						<p className="text-xs leading-none text-muted-foreground">
							{user.email}
						</p>
					</div>
				</DropdownMenuLabel>
				<DropdownMenuSeparator />
				<DropdownMenuItem asChild>
					<Link href="/profile" className="cursor-pointer">
						<User className="mr-2 size-4 hover:text-background" />
						<span>Mi Perfil</span>
					</Link>
				</DropdownMenuItem>
				{(user.role === "ADMIN" || user.role === "COLLABORATOR") && (
					<DropdownMenuItem asChild>
						<Link
							href="/admin/dashboard"
							className="cursor-pointer"
						>
							<LayoutDashboard className="mr-2 size-4 hover:text-background" />
							<span>Panel de Control</span>
						</Link>
					</DropdownMenuItem>
				)}
				<DropdownMenuSeparator />
				<DropdownMenuItem onClick={logout} className="cursor-pointer">
					<LogOut className="mr-2 size-4 hover:text-background" />
					<span>Cerrar Sesión</span>
				</DropdownMenuItem>
			</DropdownMenuContent>
		</DropdownMenu>
	);
}
