"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { CTAButton } from "@/components/cta-button";
import {
	Card,
	CardContent,
	CardFooter,
	CardHeader,
} from "@/components/ui/card";
import { formatDate } from "@/lib/utils";
import {
	ArrowRight,
	TrendingUp,
	BookOpen,
	Shield,
	Eye,
	MessageSquare,
	Megaphone,
} from "lucide-react";

interface Post {
	id: string;
	title: string;
	slug: string;
	content: string;
	createdAt: string;
	author: {
		name: string | null;
		email: string;
	};
	images: { url: string }[];
	_count: {
		views: number;
		comments: number;
	};
}

export default function HomePage() {
	const [latestPosts, setLatestPosts] = useState<Post[]>([]);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		fetchLatestPosts();
	}, []);

	const fetchLatestPosts = async () => {
		try {
			const res = await fetch("/api/posts?status=PUBLISHED");
			const data = await res.json();
			
			setLatestPosts((data.posts || []).slice(0, 3));
		} catch (error) {
			console.error("Error fetching posts:", error);
		} finally {
			setLoading(false);
		}
	};

	return (
		<div className="flex flex-col">
			{}
			<section className="relative overflow-hidden bg-linear-to-b from-muted/50 to-background py-20 md:py-32">
				<div className="container mx-auto px-4">
					<div className="mx-auto max-w-3xl text-center">
						<h1
							className="mb-6 text-balance text-4xl font-bold tracking-tight md:text-6xl text-primary"
							data-aos="fade-up"
						>
							Bienvenido a Daily Economics
						</h1>
						<h2
							className="mb-6 text-balance text-3xl font-bold tracking-tight md:text-5xl text-accent"
							data-aos="fade-up"
							data-aos-delay="100"
						>
							Entendé la economía y las finanzas de forma simple
						</h2>
						<p
							className="mb-8 text-pretty text-lg text-muted-foreground md:text-xl"
							data-aos="fade-up"
							data-aos-delay="200"
						>
							Análisis, guías prácticas y contenido de calidad
							para que tomes mejores decisiones financieras.
						</p>
						<div
							className="flex flex-col gap-4 sm:flex-row sm:justify-center"
							data-aos="fade-up"
							data-aos-delay="300"
						>
							<CTAButton href="/blog" variant="primary">
								Ver artículos
							</CTAButton>
							<CTAButton href="/register" variant="outline">
								Registrarme
							</CTAButton>
						</div>
					</div>
				</div>
			</section>

			{}
			<section className="py-20">
				<div className="container mx-auto px-4">
					<div
						className="mx-auto max-w-2xl text-center"
						data-aos="fade-up"
					>
						<h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">
							Por qué leernos
						</h2>
						<p className="mb-12 text-muted-foreground">
							Contenido confiable y actualizado sobre economía y
							finanzas en Argentina
						</p>
					</div>

					<div className="grid gap-8 md:grid-cols-3">
						<div
							className="flex flex-col items-center text-center"
							data-aos="fade-up"
							data-aos-delay="100"
						>
							<div className="mb-4 flex size-14 items-center justify-center rounded-lg bg-primary/10">
								<TrendingUp className="size-6 text-primary" />
							</div>
							<h3 className="mb-2 text-xl font-semibold">
								Análisis profundo
							</h3>
							<p className="text-muted-foreground">
								Explicaciones claras de temas complejos
								adaptadas al contexto argentino.
							</p>
						</div>

						<div
							className="flex flex-col items-center text-center"
							data-aos="fade-up"
							data-aos-delay="200"
						>
							<div className="mb-4 flex size-14 items-center justify-center rounded-lg bg-primary/10">
								<BookOpen className="size-6 text-primary" />
							</div>
							<h3 className="mb-2 text-xl font-semibold">
								Guías prácticas
							</h3>
							<p className="text-muted-foreground">
								Consejos accionables para mejorar tus finanzas
								personales y profesionales.
							</p>
						</div>

						<div
							className="flex flex-col items-center text-center"
							data-aos="fade-up"
							data-aos-delay="300"
						>
							<div className="mb-4 flex size-14 items-center justify-center rounded-lg bg-primary/10">
								<Shield className="size-6 text-primary" />
							</div>
							<h3 className="mb-2 text-xl font-semibold">
								Información confiable
							</h3>
							<p className="text-muted-foreground">
								Contenido verificado y actualizado por expertos
								en economía y finanzas.
							</p>
						</div>
					</div>
				</div>
			</section>

			{}
			<section className="bg-muted/30 py-20">
				<div className="container mx-auto px-4">
					<div className="mb-12 text-center">
						<h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">
							Últimos artículos
						</h2>
						<p className="text-muted-foreground">
							Mantenete al día con nuestras últimas publicaciones
						</p>
					</div>

					{loading ? (
						<div className="text-center text-muted-foreground">
							Cargando artículos...
						</div>
					) : latestPosts.length === 0 ? (
						<div className="text-center text-muted-foreground">
							No hay artículos disponibles
						</div>
					) : (
						<div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2 lg:grid-cols-3">
							{latestPosts.map((post, index) => (
								<Link key={post.id} href={`/blog/${post.slug}`}>
									<div
										data-aos="fade-up"
										data-aos-delay={index * 100}
									>
										<Card className="h-full overflow-hidden transition-shadow hover:shadow-lg">
											{post.images[0] ? (
												<div className="aspect-video w-full overflow-hidden">
													<img
														src={
															post.images[0]
																.url ||
															"/placeholder.svg"
														}
														alt={post.title}
														className="h-full w-full object-cover transition-transform hover:scale-105"
													/>
												</div>
											) : (
												<div className="aspect-video w-full bg-muted" />
											)}
											<CardHeader>
												<div className="mb-2 text-xs text-muted-foreground">
													{formatDate(post.createdAt)}
												</div>
												<h3 className="line-clamp-2 text-xl font-bold leading-tight">
													{post.title}
												</h3>
											</CardHeader>
											<CardContent>
												<p className="line-clamp-3 text-sm text-muted-foreground">
													{post.content.substring(
														0,
														150
													)}
													...
												</p>
											</CardContent>
											<CardFooter className="flex gap-4 text-xs text-muted-foreground">
												<div className="flex items-center gap-1">
													<Eye className="size-3" />
													<span>
														{post._count.views}
													</span>
												</div>
												<div className="flex items-center gap-1">
													<MessageSquare className="size-3" />
													<span>
														{post._count.comments}
													</span>
												</div>
											</CardFooter>
										</Card>
									</div>
								</Link>
							))}
						</div>
					)}

					<div className="mt-12 text-center max-w-md mx-auto">
						<CTAButton href="/blog" variant="outline" icon>
							Ver todos los artículos
						</CTAButton>
					</div>
				</div>
			</section>

			{}
			<section className="py-20">
				<div className="container mx-auto px-4">
					<div className="mx-auto max-w-4xl">
						<div className="grid gap-12 md:grid-cols-2 md:items-center">
							<div
								className="order-2 md:order-1"
								data-aos="fade-right"
							>
								<h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl text-primary">
									¿Quién es Adriel Segura?
								</h2>
								<div className="space-y-4 text-muted-foreground text-base">
									<p>
										Economista especializado en análisis
										macroeconómico y finanzas personales con
										más de 10 años de experiencia en el
										mercado argentino.
									</p>
									<p>
										A través de Daily Economics, comparto
										análisis profundos y guías prácticas
										para ayudar a las personas a tomar
										mejores decisiones financieras en un
										contexto económico complejo.
									</p>
									<p>
										Mi objetivo es democratizar el
										conocimiento económico y financiero,
										haciéndolo accesible para todos sin
										importar su nivel de experiencia.
									</p>
								</div>
								<div className="mt-6">
									<CTAButton
										href="/blog"
										variant="primary"
										icon
									>
										Leer mis artículos
									</CTAButton>
								</div>
							</div>
							<div
								className="order-1 md:order-2"
								data-aos="fade-left"
							>
								<div className="aspect-square overflow-hidden rounded-lg bg-muted">
									<Image
										src={
											`${"/adriel.webp"}` ||
											"/placeholder.svg"
										}
										alt="Adriel Segura"
										className="size-full object-cover"
										width={500}
										height={500}
									/>
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>

			{}
			<section className="bg-accent/10 py-20">
				<div className="container mx-auto px-4">
					<div
						className="mx-auto max-w-3xl text-center"
						data-aos="zoom-in"
					>
						<div className="mb-6 inline-flex items-center justify-center rounded-full bg-secondary p-4">
							<Megaphone className="size-8 text-background" />
						</div>
						<h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">
							¿Querés anunciar en Daily Economics?
						</h2>
						<p className="mb-8 text-lg text-muted-foreground">
							Llegá a una audiencia comprometida de profesionales
							y entusiastas de la economía y las finanzas.
							Ofrecemos espacios publicitarios estratégicos para
							maximizar el impacto de tu marca.
						</p>
						<div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
							<CTAButton
								href="mailto:publicidad@dailyeconomics.com"
								variant="primary"
								external
							>
								Contactar para publicidad
							</CTAButton>
							<CTAButton
								href="/media-kit.pdf"
								variant="outline"
								external
								download
							>
								Descargar Media Kit
							</CTAButton>
						</div>
					</div>
				</div>
			</section>

			{}
			<section className="bg-primary py-16 text-primary-foreground min-h-[480px] grid place-items-center">
				<div className="max-w-md px-4 text-center">
					<h2 className="mb-4 text-3xl font-bold tracking-tight">
						Comenzá a leer hoy
					</h2>
					<p className="mx-auto mb-8 max-w-2xl text-lg opacity-90">
						Accedé a todos nuestros artículos y mantenete informado
						sobre las últimas novedades en economía y finanzas.
					</p>
					<CTAButton
						href="/blog"
						variant="secondary"
						icon
						className="bg-white text-primary hover:bg-white/90"
					>
						Explorar blog
					</CTAButton>
				</div>
			</section>
		</div>
	);
}
