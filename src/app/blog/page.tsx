"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import {
	Card,
	CardContent,
	CardFooter,
	CardHeader,
} from "@/components/ui/card";
import { WithPagination } from "@/components/with-pagination";
import { formatDate } from "@/lib/utils";
import { Search, Eye, MessageSquare } from "lucide-react";

interface Post {
	id: string;
	title: string;
	slug: string;
	content: string;
	status: string;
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

const POSTS_PER_PAGE = 5;

export default function BlogPage() {
	const [posts, setPosts] = useState<Post[]>([]);
	const [search, setSearch] = useState("");
	const [loading, setLoading] = useState(true);
	const [currentPage, setCurrentPage] = useState(1);

	useEffect(() => {
		fetchPosts();
	}, [search]);

	useEffect(() => {
		
		setCurrentPage(1);
	}, [search]);

	const fetchPosts = async () => {
		try {
			const params = new URLSearchParams();
			if (search) params.append("search", search);
			params.append("status", "PUBLISHED");

			const res = await fetch(`/api/posts?${params}`);
			const data = await res.json();
			setPosts(data.posts || []);
		} catch (error) {
			console.error("Error fetching posts:", error);
		} finally {
			setLoading(false);
		}
	};

	
	const totalPages = Math.ceil(posts.length / POSTS_PER_PAGE);
	const startIndex = (currentPage - 1) * POSTS_PER_PAGE;
	const endIndex = startIndex + POSTS_PER_PAGE;
	const currentPosts = posts.slice(startIndex, endIndex);

	const handlePageChange = (page: number) => {
		setCurrentPage(page);
		
		window.scrollTo({ top: 0, behavior: "smooth" });
	};

	return (
		<div className="container mx-auto px-4 py-12">
			<div className="mx-auto max-w-4xl">
				<div className="mb-12 text-center">
					<h1 className="mb-4 text-4xl font-bold tracking-tight">
						Blog
					</h1>
					<p className="text-lg text-muted-foreground">
						Artículos sobre economía y finanzas
					</p>
				</div>

				{}
				<div className="relative mb-8">
					<Search className="absolute left-3 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" />
					<Input
						type="text"
						placeholder="Buscar artículos..."
						value={search}
						onChange={(e) => setSearch(e.target.value)}
						className="pl-10"
					/>
				</div>

				{}
				{loading ? (
					<div className="text-center text-muted-foreground">
						Cargando...
					</div>
				) : posts.length === 0 ? (
					<div className="text-center text-muted-foreground">
						No se encontraron artículos
					</div>
				) : (
					<WithPagination
						pagination={{
							currentPage,
							totalPages,
							onPageChange: handlePageChange,
							itemsPerPage: POSTS_PER_PAGE,
							totalItems: posts.length,
						}}
					>
						<div className="grid gap-6">
							{currentPosts.map((post, index) => (
								<Link key={post.id} href={`/blog/${post.slug}`}>
									<div
										data-aos="fade-up"
										data-aos-delay={(index % 3) * 100}
									>
										<Card className="overflow-hidden transition-shadow hover:shadow-lg md:h-64">
											<div className="md:flex md:h-full">
												{post.images[0] ? (
													<div className="h-40 w-full md:h-auto md:w-1/3 md:min-h-full">
														<img
															src={
																post.images[0]
																	.url ||
																"/placeholder.svg"
															}
															alt={post.title}
															className="h-full w-full object-cover"
														/>
													</div>
												) : (
													<div className="h-40 w-full bg-muted md:h-auto md:w-1/3 md:min-h-full" />
												)}
												<div className="md:w-2/3">
													<CardHeader>
														<div className="mb-2 flex items-center gap-2 text-sm text-muted-foreground">
															<span>
																{formatDate(
																	post.createdAt
																)}
															</span>
															<span>•</span>
															<span>
																{post.author
																	.name ||
																	post.author
																		.email}
															</span>
														</div>
														<h2 className="text-2xl font-bold leading-tight">
															{post.title}
														</h2>
													</CardHeader>
													<CardContent>
														<p className="line-clamp-2 text-muted-foreground mb-2">
															{post.content.substring(
																0,
																150
															)}
															...
														</p>
													</CardContent>
													<CardFooter className="flex gap-4 text-sm text-muted-foreground">
														<div className="flex items-center gap-1">
															<Eye className="size-4" />
															<span>
																{
																	post._count
																		.views
																}
															</span>
														</div>
														<div className="flex items-center gap-1">
															<MessageSquare className="size-4" />
															<span>
																{
																	post._count
																		.comments
																}
															</span>
														</div>
													</CardFooter>
												</div>
											</div>
										</Card>
									</div>
								</Link>
							))}
						</div>
					</WithPagination>
				)}
			</div>
		</div>
	);
}
