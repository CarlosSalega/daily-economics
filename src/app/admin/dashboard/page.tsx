"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, Eye, TrendingUp, MessageSquare } from "lucide-react";

interface Stats {
	totalPosts: number;
	totalViews: number;
	totalComments: number;
	topPosts: Array<{
		id: string;
		title: string;
		views: number;
	}>;
}

export default function DashboardPage() {
	const [stats, setStats] = useState<Stats>({
		totalPosts: 0,
		totalViews: 0,
		totalComments: 0,
		topPosts: [],
	});
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		fetchStats();
	}, []);

	const fetchStats = async () => {
		try {
			const token = localStorage.getItem("auth_token");
			const res = await fetch("/api/posts", {
				headers: {
					Authorization: `Bearer ${token}`,
				},
			});
			const data = await res.json();

			if (data.posts) {
				const totalPosts = data.posts.length;
				const totalViews = data.posts.reduce(
					(acc: number, post: any) => acc + post._count.views,
					0
				);
				const totalComments = data.posts.reduce(
					(acc: number, post: any) => acc + post._count.comments,
					0
				);
				const topPosts = data.posts
					.sort((a: any, b: any) => b._count.views - a._count.views)
					.slice(0, 5)
					.map((post: any) => ({
						id: post.id,
						title: post.title,
						views: post._count.views,
					}));

				setStats({
					totalPosts,
					totalViews,
					totalComments,
					topPosts,
				});
			}
		} catch (error) {
			console.error("Error fetching stats:", error);
		} finally {
			setLoading(false);
		}
	};

	if (loading) {
		return <div>Cargando estadísticas...</div>;
	}

	return (
		<div>
			<h1 className="mb-8 text-3xl font-bold">Dashboard</h1>

			{}
			<div className="mb-8 grid gap-4 md:grid-cols-3">
				<Card>
					<CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
						<CardTitle className="text-sm font-medium">
							Total Posts
						</CardTitle>
						<FileText className="size-4 text-muted-foreground" />
					</CardHeader>
					<CardContent>
						<div className="text-2xl font-bold">
							{stats.totalPosts}
						</div>
					</CardContent>
				</Card>

				<Card>
					<CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
						<CardTitle className="text-sm font-medium">
							Total Vistas
						</CardTitle>
						<Eye className="size-4 text-muted-foreground" />
					</CardHeader>
					<CardContent>
						<div className="text-2xl font-bold">
							{stats.totalViews}
						</div>
					</CardContent>
				</Card>

				<Card>
					<CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
						<CardTitle className="text-sm font-medium">
							Total Comentarios
						</CardTitle>
						<MessageSquare className="size-4 text-muted-foreground" />
					</CardHeader>
					<CardContent>
						<div className="text-2xl font-bold">
							{stats.totalComments}
						</div>
					</CardContent>
				</Card>
			</div>

			{}
			<Card>
				<CardHeader>
					<CardTitle className="flex items-center gap-2">
						<TrendingUp className="size-5" />
						Posts más vistos
					</CardTitle>
				</CardHeader>
				<CardContent>
					{stats.topPosts.length === 0 ? (
						<p className="text-muted-foreground">
							No hay posts aún
						</p>
					) : (
						<div className="space-y-4">
							{stats.topPosts.map((post, idx) => (
								<div
									key={post.id}
									className="flex items-center justify-between gap-4 border-b pb-2 last:border-0"
								>
									<div className="flex min-w-0 flex-1 items-center gap-3">
										<span className="shrink-0 text-2xl font-bold text-muted-foreground">
											{idx + 1}
										</span>
										<span className="truncate font-medium">
											{post.title}
										</span>
									</div>
									<span className="shrink-0 text-sm text-muted-foreground">
										{post.views} vistas
									</span>
								</div>
							))}
						</div>
					)}
				</CardContent>
			</Card>
		</div>
	);
}
