import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface CTAButtonProps {
	href: string;
	children: React.ReactNode;
	variant?: "primary" | "outline" | "link" | "secondary";
	icon?: boolean;
	IconComponent?: LucideIcon | React.ComponentType<any>;
	className?: string;
	external?: boolean;
	download?: boolean;
}

export function CTAButton({
	href,
	children,
	variant = "primary",
	icon = false,
	IconComponent = ArrowRight,
	className,
	external = false,
	download = false,
}: CTAButtonProps) {
	const variantStyles = {
		primary: "gap-2 h-14 w-full xs:min-w-36 text-lg",
		outline: "gap-2 h-14 w-full xs:min-w-36 text-lg",
		link: "gap-2 h-14 w-full xs:min-w-36 text-lg",
		secondary: "gap-2 h-14 w-full xs:min-w-36 text-lg",
	};

	const buttonVariant = {
		primary: "default" as const,
		outline: "outline" as const,
		link: "link" as const,
		secondary: "secondary" as const,
	};

	const buttonContent = (
		<Button
			size="lg"
			variant={buttonVariant[variant]}
			className={cn(variantStyles[variant], className)}
		>
			{children}
			{icon && IconComponent && <IconComponent className="size-4" />}
		</Button>
	);

	if (external) {
		return (
			<a href={href} download={download || undefined}>
				{buttonContent}
			</a>
		);
	}

	return <Link href={href}>{buttonContent}</Link>;
}
