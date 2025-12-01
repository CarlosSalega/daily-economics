import bcrypt from "bcryptjs";
import slugify from "slugify";
import { prisma } from "@/lib/prisma";

async function main() {
	console.log("🌱 Iniciando seed...");

	// ----------------------------------------
	// 1. Crear usuarios
	// ----------------------------------------
	const passwordHash = await bcrypt.hash("admin123", 10);

	const admin = await prisma.user.upsert({
		where: { email: "admin@blog.com" },
		update: {},
		create: {
			name: "Administrador",
			email: "admin@blog.com",
			role: "ADMIN",
			passwordHash,
		},
	});

	const collaborator = await prisma.user.upsert({
		where: { email: "colab@blog.com" },
		update: {},
		create: {
			name: "Colaborador",
			email: "colab@blog.com",
			role: "COLLABORATOR",
			passwordHash,
		},
	});

	const user = await prisma.user.upsert({
		where: { email: "user@blog.com" },
		update: {},
		create: {
			name: "Usuario Lector",
			email: "user@blog.com",
			role: "USER",
			passwordHash,
		},
	});

	console.log("✔ Usuarios creados");

	// ----------------------------------------
	// 2. Posts demo (12)
	// ----------------------------------------
	const demoPosts = [
		{
			title: "Cómo entender la inflación en Argentina",
			content:
				"Este artículo explica de forma simple qué es la inflación, por qué ocurre y cómo afecta tu bolsillo. La inflación es el aumento generalizado y sostenido de los precios...",
			authorId: admin.id,
			images: [
				"https://picsum.photos/seed/inflacion1/800/600",
				"https://picsum.photos/seed/inflacion2/800/600",
			],
		},
		{
			title: "Dólar, tasas y ahorro: guía para principiantes",
			content:
				"Una guía para entender cómo funcionan el dólar, las tasas y los modos de ahorro en Argentina...",
			authorId: collaborator.id,
			images: ["https://picsum.photos/seed/dolar1/800/600"],
		},
		{
			title: "Qué es realmente el riesgo país y por qué importa",
			content:
				"El famoso 'riesgo país' es uno de los indicadores más mencionados, pero pocos entienden de qué se trata...",
			authorId: admin.id,
			images: [],
		},
		{
			title: "Qué es el déficit fiscal y por qué afecta a la economía",
			content:
				"El déficit fiscal ocurre cuando el Estado gasta más de lo que recauda. Esto puede generar inflación, emisión y endeudamiento...",
			authorId: collaborator.id,
			images: ["https://picsum.photos/seed/deficit1/800/600"],
		},
		{
			title: "Cómo funcionan las Lebacs, Leliqs y pases pasivos",
			content:
				"Los instrumentos del Banco Central son clave para entender la política monetaria. Aquí te explico cómo funcionan...",
			authorId: admin.id,
			images: ["https://picsum.photos/seed/bcra1/800/600"],
		},
		{
			title: "Impuestos en Argentina: por qué son tan altos",
			content:
				"Argentina se caracteriza por su presión tributaria elevada. Exploramos las razones históricas y actuales...",
			authorId: collaborator.id,
			images: ["https://picsum.photos/seed/impuestos1/800/600"],
		},
		{
			title: "Mercado laboral argentino: informalidad y salarios reales",
			content:
				"Más del 35% de los trabajadores son informales. ¿Qué implica esto y cómo afecta al salario real?",
			authorId: admin.id,
			images: ["https://picsum.photos/seed/laboral1/800/600"],
		},
		{
			title: "Historia del cepo cambiario en Argentina",
			content:
				"El cepo cambiario es una herramienta que aparece y desaparece según los ciclos económicos. Analizamos su historia...",
			authorId: collaborator.id,
			images: ["https://picsum.photos/seed/cepo1/800/600"],
		},
		{
			title: "Por qué suben los alimentos: estructura de costos",
			content:
				"Los precios de los alimentos suben incluso por encima de la inflación general. Analizamos la cadena de costos...",
			authorId: admin.id,
			images: ["https://picsum.photos/seed/alimentos1/800/600"],
		},
		{
			title: "Qué es una recesión y cómo se supera",
			content:
				"Una recesión es una caída prolongada del nivel de actividad económica. Te explico cómo se genera y cómo salir de ella...",
			authorId: collaborator.id,
			images: ["https://picsum.photos/seed/recesion1/800/600"],
		},
		{
			title: "Finanzas personales: cómo empezar a organizar tus gastos",
			content:
				"Tener control sobre tus finanzas personales es clave en un país inflacionario. Te doy una guía práctica...",
			authorId: user.id,
			images: ["https://picsum.photos/seed/finanzas1/800/600"],
		},
		{
			title: "Brecha cambiaria: causas y consecuencias",
			content:
				"La brecha entre el dólar oficial y los paralelos genera distorsiones y expectativas negativas...",
			authorId: admin.id,
			images: ["https://picsum.photos/seed/brecha1/800/600"],
		},
	];

	// ----------------------------------------
	// 3. Crear posts + imágenes + vistas fake
	// ----------------------------------------
	for (const item of demoPosts) {
		const createdPost = await prisma.post.create({
			data: {
				title: item.title,
				slug: slugify(item.title, { lower: true, strict: true }),
				content: item.content,
				status: "PUBLISHED",
				authorId: item.authorId,
				images: {
					create: item.images.map((url) => ({ url })),
				},
				views: {
					create: Array.from({
						length: Math.floor(Math.random() * 300) + 80,
					}).map(() => ({})),
				},
			},
		});

		console.log(`✔ Post creado: ${createdPost.title}`);
	}

	// ----------------------------------------
	// 4. Comentarios demo
	// ----------------------------------------
	const firstPost = await prisma.post.findFirst();

	if (firstPost) {
		await prisma.comment.createMany({
			data: [
				{
					content: "Excelente explicación 👏",
					postId: firstPost.id,
					authorId: user.id,
				},
				{
					content: "Me gustaría ver un análisis mensual.",
					postId: firstPost.id,
					authorId: collaborator.id,
				},
			],
		});

		console.log("✔ Comentarios agregados");
	}

	console.log("🌱 Seed finalizado con éxito.");
}

main()
	.catch((e) => {
		console.error("❌ Error ejecutando el seed:", e);
		process.exit(1);
	})
	.finally(async () => {
		await prisma.$disconnect();
	});
