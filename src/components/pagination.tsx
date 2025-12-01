import { Button } from "@/components/ui/button";
import {
	ChevronLeft,
	ChevronRight,
	ChevronsLeft,
	ChevronsRight,
} from "lucide-react";

export interface PaginationProps {
	currentPage: number;
	totalPages: number;
	onPageChange: (page: number) => void;
	itemsPerPage?: number;
	totalItems: number;
}

export function Pagination({
	currentPage,
	totalPages,
	onPageChange,
	itemsPerPage = 5,
	totalItems,
}: PaginationProps) {
	
	if (totalPages <= 1 || totalItems === 0) {
		return null;
	}

	const getPageNumbers = () => {
		const pages: (number | string)[] = [];
		const maxVisible = 5;

		if (totalPages <= maxVisible) {
			
			for (let i = 1; i <= totalPages; i++) {
				pages.push(i);
			}
		} else {
			
			pages.push(1);

			if (currentPage > 3) {
				pages.push("...");
			}

			
			const start = Math.max(2, currentPage - 1);
			const end = Math.min(totalPages - 1, currentPage + 1);

			for (let i = start; i <= end; i++) {
				pages.push(i);
			}

			if (currentPage < totalPages - 2) {
				pages.push("...");
			}

			
			pages.push(totalPages);
		}

		return pages;
	};

	const startItem = (currentPage - 1) * itemsPerPage + 1;
	const endItem = Math.min(currentPage * itemsPerPage, totalItems);

	return (
		<div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
			{}
			<p className="text-sm text-muted-foreground">
				Mostrando <span className="font-medium">{startItem}</span> a{" "}
				<span className="font-medium">{endItem}</span> de{" "}
				<span className="font-medium">{totalItems}</span> resultados
			</p>

			{}
			<div className="flex items-center gap-1">
				{}
				<Button
					variant="outline"
					size="icon"
					onClick={() => onPageChange(1)}
					disabled={currentPage === 1}
					className="hidden sm:inline-flex"
				>
					<ChevronsLeft className="size-4" />
					<span className="sr-only">Primera página</span>
				</Button>

				{}
				<Button
					variant="outline"
					size="icon"
					onClick={() => onPageChange(currentPage - 1)}
					disabled={currentPage === 1}
				>
					<ChevronLeft className="size-4" />
					<span className="sr-only">Página anterior</span>
				</Button>

				{}
				<div className="flex items-center gap-1">
					{getPageNumbers().map((page, index) => {
						if (page === "...") {
							return (
								<span
									key={`ellipsis-${index}`}
									className="px-2 text-muted-foreground"
								>
									...
								</span>
							);
						}

						return (
							<Button
								key={page}
								variant={
									currentPage === page ? "default" : "outline"
								}
								size="icon"
								onClick={() => onPageChange(page as number)}
								className="hidden sm:inline-flex"
							>
								{page}
							</Button>
						);
					})}
				</div>

				{}
				<div className="flex items-center gap-2 px-3 sm:hidden">
					<span className="text-sm font-medium">
						{currentPage} / {totalPages}
					</span>
				</div>

				{}
				<Button
					variant="outline"
					size="icon"
					onClick={() => onPageChange(currentPage + 1)}
					disabled={currentPage === totalPages}
				>
					<ChevronRight className="size-4" />
					<span className="sr-only">Página siguiente</span>
				</Button>

				{}
				<Button
					variant="outline"
					size="icon"
					onClick={() => onPageChange(totalPages)}
					disabled={currentPage === totalPages}
					className="hidden sm:inline-flex"
				>
					<ChevronsRight className="size-4" />
					<span className="sr-only">Última página</span>
				</Button>
			</div>
		</div>
	);
}
