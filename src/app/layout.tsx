import type React from "react";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Toaster } from "@/components/ui/toaster";
import { AuthProvider } from "@/context/auth-context";
import { AOSInit } from "@/components/aos-init";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
	metadataBase: new URL(
		process.env.NEXT_PUBLIC_SITE_URL || "https://dailyeconomics.com.ar"
	),
	title: {
		default: "Daily Economics - Blog de Economía & Finanzas",
		template: "%s | Daily Economics",
	},
	description:
		"Tu fuente confiable de información sobre economía, finanzas y mercados en Argentina. Análisis profundo y noticias actualizadas.",
	keywords: [
		"Economía",
		"Finanzas",
		"Argentina",
		"Mercados",
		"Inversiones",
		"Dólar",
		"Inflación",
		"Política Económica",
	],
	authors: [
		{
			name: "Adriel Segura",
			url:
				process.env.NEXT_PUBLIC_SITE_URL ||
				"https://dailyeconomics.com.ar",
		},
	],
	creator: "Adriel Segura",
	openGraph: {
		type: "website",
		locale: "es_AR",
		url:
			process.env.NEXT_PUBLIC_SITE_URL || "https://dailyeconomics.com.ar",
		title: "Daily Economics - Blog de Economía & Finanzas",
		description:
			"Análisis económico y financiero de Argentina y el mundo. Noticias, opiniones y tendencias de mercado.",
		siteName: "Daily Economics",
		images: [
			{
				url: "/preview.webp",
				width: 1200,
				height: 630,
				alt: "Daily Economics Preview",
			},
		],
	},
	twitter: {
		card: "summary_large_image",
		title: "Daily Economics - Blog de Economía & Finanzas",
		description:
			"Análisis económico y financiero de Argentina y el mundo. Noticias, opiniones y tendencias de mercado.",
		images: ["/preview.webp"],
		creator: "@_adrielsegura",
	},
	icons: {
		icon: [
			{
				url: "/favicon.ico",
				media: "(prefers-color-scheme: light)",
			},
			{
				url: "/favicon.ico",
				media: "(prefers-color-scheme: dark)",
			},
			{
				url: "/favicon.ico",
				type: "image/x-icon",
			},
		],
		apple: "/apple-icon.png",
	},
	robots: {
		index: true,
		follow: true,
		googleBot: {
			index: true,
			follow: true,
			"max-video-preview": -1,
			"max-image-preview": "large",
			"max-snippet": -1,
		},
	},
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="es">
			<body className={inter.className}>
				<AuthProvider>
					<AOSInit />
					<div className="flex min-h-screen flex-col">
						<Header />
						<main className="flex-1">{children}</main>
						<Footer />
					</div>
					<Toaster />
				</AuthProvider>
				<Analytics />
			</body>
		</html>
	);
}
