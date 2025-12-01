import { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { PostDetail } from "@/components/post-detail";

interface PageProps {
	params: Promise<{ slug: string }>;
}

async function getPost(slug: string) {
	return await prisma.post.findUnique({
		where: { slug },
		include: {
			author: {
				select: {
					name: true,
					email: true,
				},
			},
			images: true,
			_count: {
				select: {
					views: true,
					comments: true,
				},
			},
		},
	});
}

export async function generateMetadata({
	params,
}: PageProps): Promise<Metadata> {
	const { slug } = await params;
	const post = await getPost(slug);

	if (!post) {
		return {
			title: "Post no encontrado",
		};
	}

	const description =
		post.content.length > 160
			? post.content.substring(0, 160) + "..."
			: post.content;

	return {
		title: post.title,
		description,
		openGraph: {
			title: post.title,
			description,
			type: "article",
			publishedTime: post.createdAt.toISOString(),
			authors: [post.author.name || "Daily Economics"],
			images:
				post.images.length > 0
					? [
							{
								url: post.images[0].url,
								width: 1200,
								height: 630,
								alt: post.title,
							},
					  ]
					: [],
		},
		twitter: {
			card: "summary_large_image",
			title: post.title,
			description,
			images: post.images.length > 0 ? [post.images[0].url] : [],
		},
	};
}

export default async function Page({ params }: PageProps) {
	const { slug } = await params;
	const post = await getPost(slug);

	const serializedPost = post
		? {
				...post,
				id: post.id,
				createdAt: post.createdAt.toISOString(),
		  }
		: null;

	return <PostDetail initialPost={serializedPost as any} slug={slug} />;
}
