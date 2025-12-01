import { Pagination, type PaginationProps } from "./pagination";

interface WithPaginationProps {
	pagination?: PaginationProps;
	children: React.ReactNode;
	containerClassName?: string;
	contentClassName?: string;
}

export function WithPagination({
	pagination,
	children,
	containerClassName = "flex flex-col min-h-[600px]",
	contentClassName = "flex-1",
}: WithPaginationProps) {
	return (
		<div className={containerClassName}>
			{}
			<div className={contentClassName}>{children}</div>

			{}
			{pagination && (
				<div className="mt-6 border-t pt-4">
					<Pagination {...pagination} />
				</div>
			)}
		</div>
	);
}
