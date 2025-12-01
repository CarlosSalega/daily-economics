"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/lib/utils";
import { Edit, Trash2, Eye, PlusCircle } from "lucide-react";
import {
	AlertDialog,
	AlertDialogAction,
	AlertDialogCancel,
	AlertDialogContent,
	AlertDialogDescription,
	AlertDialogFooter,
	AlertDialogHeader,
	AlertDialogTitle,
} from "@/components/ui/alert-dialog";

interface Post {
	id: string;
	title: string;
	slug: string;
	status: string;
	createdAt: string;
	author: {
		name: string | null;
	};
	_count: {
		views: number;
		comments: number;
	};
}

export default function PostsListPage() {
	const [posts, setPosts] = useState<Post[]>([]);
	const [loading, setLoading] = useState(true);
	const [deleteId, setDeleteId] = useState<string | null>(null);

	useEffect(() => {
		fetchPosts();
	}, []);

	const fetchPosts = async () => {
		try {
			const token = localStorage.getItem("auth_token");
			const res = await fetch("/api/posts", {
				headers: {
					Authorization: `Bearer ${token}`,
				},
			});
			const data = await res.json();
			setPosts(data.posts || []);
		} catch (error) {
			console.error("Error fetching posts:", error);
		} finally {
			setLoading(false);
		}
	};

	const handleDelete = async () => {
		if (!deleteId) return;

		try {
			const token = localStorage.getItem("auth_token");
			const res = await fetch(`/api/posts/${deleteId}`, {
				method: "DELETE",
				headers: {
					Authorization: `Bearer ${token}`,
				},
			});

			if (res.ok) {
				fetchPosts();
			}
		} catch (error) {
			console.error("Error deleting post:", error);
		} finally {
			setDeleteId(null);
		}
	};

	return (
		<div>
			<div className="mb-8 flex items-center justify-between">
				<h1 className="text-3xl font-bold">Posts</h1>
				<Link href="/admin/posts/new">
					<Button className="h-12">
						<PlusCircle className="mr-2 size-4" />
						Nuevo Post
					</Button>
				</Link>
			</div>

			{loading ? (
				<div>Cargando...</div>
			) : posts.length === 0 ? (
				<Card>
					<CardContent className="py-12 text-center">
						<p className="text-muted-foreground">
							No hay posts creados. Creá tu primer post para
							comenzar.
						</p>
						<Link href="/admin/posts/new">
							<Button className="mt-4 h-12">
								<PlusCircle className="mr-2 size-4" />
								Crear Post
							</Button>
						</Link>
					</CardContent>
				</Card>
			) : (
				<div className="space-y-4">
					{posts.map((post) => (
						<Card key={post.id}>
							<CardHeader>
								<div className="flex items-start justify-between">
									<div className="flex-1">
										<div className="mb-2 flex items-center gap-2">
											<Badge
												variant={
													post.status === "PUBLISHED"
														? "default"
														: "secondary"
												}
											>
												{post.status === "PUBLISHED"
													? "Publicado"
													: "Borrador"}
											</Badge>
											<span className="text-sm text-muted-foreground">
												{formatDate(post.createdAt)}
											</span>
										</div>
										<CardTitle className="text-xl">
											{post.title}
										</CardTitle>
										<p className="mt-1 text-sm text-muted-foreground">
											Por {post.author.name || "Anónimo"}
										</p>
									</div>
									<div className="flex gap-2">
										<Link
											href={`/admin/posts/${post.id}/edit`}
										>
											<Button size="sm" variant="outline">
												<Edit className="size-4" />
											</Button>
										</Link>
										<Button
											size="sm"
											variant="outline"
											onClick={() => setDeleteId(post.id)}
										>
											<Trash2 className="size-4" />
										</Button>
									</div>
								</div>
							</CardHeader>
							<CardContent>
								<div className="flex items-center gap-4 text-sm text-muted-foreground">
									<div className="flex items-center gap-1">
										<Eye className="size-4" />
										<span>{post._count.views} vistas</span>
									</div>
								</div>
							</CardContent>
						</Card>
					))}
				</div>
			)}

			<AlertDialog
				open={!!deleteId}
				onOpenChange={() => setDeleteId(null)}
			>
				<AlertDialogContent>
					<AlertDialogHeader>
						<AlertDialogTitle>¿Estás seguro?</AlertDialogTitle>
						<AlertDialogDescription>
							Esta acción no se puede deshacer. El post será
							eliminado permanentemente.
						</AlertDialogDescription>
					</AlertDialogHeader>
					<AlertDialogFooter>
						<AlertDialogCancel className="h-12">
							Cancelar
						</AlertDialogCancel>
						<AlertDialogAction
							className="h-12"
							onClick={handleDelete}
						>
							Eliminar
						</AlertDialogAction>
					</AlertDialogFooter>
				</AlertDialogContent>
			</AlertDialog>
		</div>
	);
}
