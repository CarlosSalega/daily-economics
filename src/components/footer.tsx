import Link from "next/link";

export function Footer() {
	return (
		<footer className="border-t bg-muted/50 py-12">
			<div className="container mx-auto px-4">
				<div className="grid gap-8 md:grid-cols-3">
					<div>
						<h3 className="mb-4 text-lg font-semibold text-primary">
							Daily Economics{" "}
							<span className="text-secondary text-sm">
								by Adriel Segura
							</span>
						</h3>
						<p className="text-sm text-balance text-muted-foreground">
							Tu fuente confiable de información sobre economía y
							finanzas en Argentina.
						</p>
					</div>

					<div>
						<h4 className="mb-4 text-sm font-semibold">Enlaces</h4>
						<ul className="space-y-2 text-sm text-muted-foreground">
							<li>
								<Link
									href="/"
									className="hover:text-foreground"
								>
									Inicio
								</Link>
							</li>
							<li>
								<Link
									href="/blog"
									className="hover:text-foreground"
								>
									Blog
								</Link>
							</li>
							<li>
								<Link
									href="/contacto"
									className="hover:text-foreground"
								>
									Contacto
								</Link>
							</li>
							<li>
								<Link
									href="/login"
									className="hover:text-foreground"
								>
									Iniciar Sesión
								</Link>
							</li>
						</ul>
					</div>

					<div>
						<h4 className="mb-4 text-sm font-semibold">Contacto</h4>
						<p className="text-sm text-muted-foreground">
							contacto@dailyeconomics.com.ar
						</p>
					</div>
				</div>

				<div className="mt-8 border-t pt-8 text-center text-sm text-muted-foreground">
					© {new Date().getFullYear()} Daily Economics - Derechos
					Reservados.
				</div>
			</div>
		</footer>
	);
}
