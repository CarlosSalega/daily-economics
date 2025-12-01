"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { formatDate } from "@/lib/utils";
import { Eye, User, Calendar, Loader2 } from "lucide-react";

interface Post {
	id: string;
	title: string;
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

interface Comment {
	id: string;
	content: string;
	createdAt: string;
	author: {
		name: string | null;
		email: string;
	};
}

interface PostDetailProps {
	initialPost: Post | null;
	slug: string;
}

export function PostDetail({ initialPost, slug }: PostDetailProps) {
	const { user } = useAuth();

	const [post, setPost] = useState<Post | null>(initialPost);
	const [comments, setComments] = useState<Comment[]>([]);
	const [newComment, setNewComment] = useState("");
	const [loading, setLoading] = useState(!initialPost);
	const [submitting, setSubmitting] = useState(false);

	useEffect(() => {
		if (!initialPost) {
			fetchPost();
		}
		fetchComments();
		incrementViews();
	}, [slug, initialPost]);

	const fetchPost = async () => {
		try {
			const res = await fetch(`/api/posts?slug=${slug}`);
			const data = await res.json();
			if (data.posts && data.posts.length > 0) {
				setPost(data.posts[0]);
			}
		} catch (error) {
			console.error("Error fetching post:", error);
		} finally {
			setLoading(false);
		}
	};

	const fetchComments = async () => {
		try {
			const res = await fetch(`/api/posts?slug=${slug}`);
			const data = await res.json();
			if (data.posts && data.posts.length > 0) {
				setComments([]);
			}
		} catch (error) {
			console.error("Error fetching comments:", error);
		}
	};

	const incrementViews = async () => {};

	const handleSubmitComment = async (e: React.FormEvent) => {
		e.preventDefault();
		if (!user || !post) return;

		setSubmitting(true);
		try {
			const token = localStorage.getItem("auth_token");
			const res = await fetch("/api/comments", {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
					Authorization: `Bearer ${token}`,
				},
				body: JSON.stringify({
					content: newComment,
					postId: post.id,
				}),
			});

			if (res.ok) {
				setNewComment("");
				fetchComments();
			}
		} catch (error) {
			console.error("Error submitting comment:", error);
		} finally {
			setSubmitting(false);
		}
	};

	if (loading) {
		return (
			<div className="container mx-auto flex min-h-[60vh] items-center justify-center px-4">
				<Loader2 className="size-8 animate-spin text-primary" />
			</div>
		);
	}

	if (!post) {
		return (
			<div className="container mx-auto px-4 py-12 text-center">
				<h1 className="text-2xl font-bold">Post no encontrado</h1>
			</div>
		);
	}

	return (
		<article className="container mx-auto px-4 py-12">
			<div className="mx-auto max-w-3xl">
				{/* Header */}
				<header className="mb-8">
					<h1 className="mb-4 text-balance text-4xl font-bold tracking-tight md:text-5xl">
						{post.title}
					</h1>

					<div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
						<div className="flex items-center gap-2">
							<User className="size-4" />
							<span>{post.author.name || post.author.email}</span>
						</div>
						<div className="flex items-center gap-2">
							<Calendar className="size-4" />
							<span>{formatDate(post.createdAt)}</span>
						</div>
						<div className="flex items-center gap-2">
							<Eye className="size-4" />
							<span>{post._count.views} vistas</span>
						</div>
					</div>
				</header>

				{/* Featured Image */}
				{post.images.length > 0 ? (
					<div className="mb-8 space-y-4">
						{post.images.map((image, idx) => (
							<img
								key={idx}
								src={image.url || "/placeholder.svg"}
								alt={`${post.title} - imagen ${idx + 1}`}
								className="w-full rounded-lg object-cover"
							/>
						))}
					</div>
				) : (
					<div className="mb-8 aspect-video w-full rounded-lg bg-muted" />
				)}

				{/* Content */}
				<div className="prose prose-slate mx-auto mb-12 max-w-none">
					<p className="whitespace-pre-wrap text-lg leading-relaxed">
						{post.content}
					</p>
				</div>

				{/* Comments Section */}
				<div className="border-t pt-8">
					<h2 className="mb-6 text-2xl font-bold">
						Comentarios ({post._count.comments})
					</h2>

					{user ? (
						<form onSubmit={handleSubmitComment} className="mb-8">
							<Textarea
								placeholder="Escribí tu comentario..."
								value={newComment}
								onChange={(e) => setNewComment(e.target.value)}
								className="mb-4"
								rows={4}
							/>
							<Button
								type="submit"
								disabled={submitting || !newComment.trim()}
							>
								{submitting ? (
									<>
										<Loader2 className="mr-2 size-4 animate-spin" />
										Enviando...
									</>
								) : (
									"Comentar"
								)}
							</Button>
						</form>
					) : (
						<Card className="mb-8">
							<CardContent className="pt-6 text-center">
								<p className="text-muted-foreground">
									Debes{" "}
									<Link
										href="/login"
										className="underline text-primary"
									>
										iniciar sesión
									</Link>{" "}
									para comentar
								</p>
							</CardContent>
						</Card>
					)}

					{/* Comments List */}
					<div className="space-y-4">
						{comments.map((comment) => (
							<Card key={comment.id}>
								<CardHeader>
									<div className="flex items-center justify-between">
										<div className="flex items-center gap-2">
											<User className="size-4" />
											<span className="font-semibold">
												{comment.author.name ||
													comment.author.email}
											</span>
										</div>
										<span className="text-sm text-muted-foreground">
											{formatDate(comment.createdAt)}
										</span>
									</div>
								</CardHeader>
								<CardContent>
									<p>{comment.content}</p>
								</CardContent>
							</Card>
						))}
					</div>
				</div>
			</div>
		</article>
	);
}
