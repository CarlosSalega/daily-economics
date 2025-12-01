"use client";

import Image from "next/image";
import { CTAButton } from "@/components/cta-button";
import {
	Mail,
	Twitter,
	Instagram,
	Youtube,
	FileText,
	Megaphone,
	type LucideIcon,
} from "lucide-react";
import { TiktokIcon } from "@/components/icons/tiktok-icon";

interface ContactLink {
	href: string;
	label: string;
	icon: LucideIcon | React.ComponentType<any>;
	variant?: "primary" | "outline" | "secondary";
	external?: boolean;
	download?: boolean;
}

const SOCIAL_LINKS: ContactLink[] = [
	{
		href: "mailto:contacto@dailyeconomics.com.ar",
		label: "Enviar Email",
		icon: Mail,
		variant: "outline",
		external: true,
	},
	{
		href: "/blog",
		label: "Leer mis artículos",
		icon: FileText,
		variant: "outline",
	},
	{
		href: "https://www.tiktok.com/@_adrielsegura",
		label: "Tiktok",
		icon: TiktokIcon,
		variant: "outline",
		external: true,
	},
	{
		href: "https://x.com/_adrielsegura",
		label: "Twitter / X",
		icon: Twitter,
		variant: "outline",
		external: true,
	},
	{
		href: "https://www.instagram.com/_adrielsegura/",
		label: "Instagram",
		icon: Instagram,
		variant: "outline",
		external: true,
	},
	{
		href: "https://www.youtube.com/@adrielseguraoficial",
		label: "YouTube",
		icon: Youtube,
		variant: "outline",
		external: true,
	},
];

const BUSINESS_LINKS: ContactLink[] = [
	{
		href: "mailto:publicidad@dailyeconomics.com",
		label: "Contactar para publicidad",
		icon: Megaphone,
		variant: "outline",
		external: true,
	},
	{
		href: "/media-kit.pdf",
		label: "Descargar Media Kit",
		icon: FileText,
		variant: "outline",
		external: true,
		download: true,
	},
];

export default function ContactPage() {
	return (
		<section className="bg-linear-to-b from-muted/30 to-background">
			<div className="container mx-auto px-4 py-16">
				<div className="mx-auto max-w-lg">
					<div className="mb-8 text-center" data-aos="fade-down">
						<div className="mx-auto mb-6 size-32 overflow-hidden rounded-full border-4 border-primary/20 shadow-xl">
							<Image
								src="/adriel.webp"
								alt="Adriel Segura"
								width={128}
								height={128}
								className="size-full object-cover"
							/>
						</div>

						<h1 className="mb-3 text-4xl font-bold tracking-tight text-primary">
							Adriel Segura
						</h1>
						<p className="mb-2 text-xl font-medium text-accent">
							Economista & Analista Financiero
						</p>
						<p className="mx-auto max-w-md text-balance text-muted-foreground">
							Conectá conmigo en redes sociales o contactame para
							consultas, colaboraciones y publicidad.
						</p>
					</div>

					<div className="space-y-4" data-aos="fade-up">
						{SOCIAL_LINKS.map((link, index) => (
							<div
								key={link.href}
								data-aos="fade-up"
								data-aos-delay={100 + index * 50}
							>
								<CTAButton
									href={link.href}
									variant={link.variant}
									icon
									IconComponent={link.icon}
									external={link.external}
									className="hover:bg-primary hover:text-background"
								>
									{link.label}
								</CTAButton>
							</div>
						))}

						<div
							className="pt-6"
							data-aos="fade-up"
							data-aos-delay={100 + SOCIAL_LINKS.length * 50}
						>
							<div className="mb-4 border-t pt-6">
								<h2 className="mb-4 text-center text-lg font-semibold text-foreground">
									Publicidad y Colaboraciones
								</h2>
							</div>

							<div className="space-y-4">
								{BUSINESS_LINKS.map((link) => (
									<CTAButton
										key={link.href}
										href={link.href}
										variant={link.variant}
										icon
										IconComponent={link.icon}
										external={link.external}
										download={link.download}
										className="hover:bg-primary hover:text-background mb-4"
									>
										{link.label}
									</CTAButton>
								))}
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
