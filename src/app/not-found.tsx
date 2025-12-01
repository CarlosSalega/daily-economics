import { CTAButton } from "@/components/cta-button";
import { FileQuestion } from "lucide-react";

export default function NotFound() {
	return (
		<div className="flex min-h-[calc(100vh-8rem)] flex-col items-center justify-center px-4 text-center">
			<div className="mb-8 flex size-24 items-center justify-center rounded-full bg-muted">
				<FileQuestion className="size-12 text-muted-foreground" />
			</div>
			<h1 className="mb-4 text-4xl font-bold tracking-tight sm:text-6xl">
				404
			</h1>
			<h2 className="mb-8 text-2xl font-semibold tracking-tight text-muted-foreground">
				Página no encontrada
			</h2>
			<p className="mb-8 max-w-md text-muted-foreground">
				Lo sentimos, no pudimos encontrar la página que estás buscando.
				Puede que haya sido eliminada o que la dirección sea incorrecta.
			</p>
			<div className="w-full max-w-xs">
				<CTAButton href="/">Volver al inicio</CTAButton>
			</div>
		</div>
	);
}
