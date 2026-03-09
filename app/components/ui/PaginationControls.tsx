import Link from "next/link";
import React from "react";

type Props = {
    currentPage: number;
    totalPages: number;
    basePath?: string;
};

export default function PaginationControls({ currentPage, totalPages, basePath = "/" }: Props) {
    if (totalPages <= 1) return null;

    const prevPage = currentPage - 1;
    const nextPage = currentPage + 1;
    const hasPrev = currentPage > 1;
    const hasNext = currentPage < totalPages;

    const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

    return (
        <nav
            aria-label="Property pagination"
            className="mt-12 flex items-center justify-center gap-2"
        >
            {/* Prev */}
            {hasPrev ? (
                <Link
                    href={`${basePath}?page=${prevPage}`}
                    className="flex items-center gap-1 px-4 py-2 rounded-lg bg-white dark:bg-white/5 border border-nordic-dark/10 dark:border-white/10 text-sm font-medium text-nordic-dark dark:text-white hover:border-mosque hover:text-mosque dark:hover:text-mosque transition-all"
                >
                    <span className="material-icons text-sm">chevron_left</span>
                    Prev
                </Link>
            ) : (
                <span className="flex items-center gap-1 px-4 py-2 rounded-lg bg-white/50 dark:bg-white/5 border border-nordic-dark/5 text-sm font-medium text-nordic-muted cursor-not-allowed select-none opacity-50">
                    <span className="material-icons text-sm">chevron_left</span>
                    Prev
                </span>
            )}

            {/* Page numbers */}
            <div className="flex items-center gap-1">
                {pages.map((p) => {
                    const isActive = p === currentPage;
                    return isActive ? (
                        <span
                            key={p}
                            aria-current="page"
                            className="w-9 h-9 flex items-center justify-center rounded-lg bg-nordic-dark dark:bg-white text-white dark:text-nordic-dark text-sm font-semibold"
                        >
                            {p}
                        </span>
                    ) : (
                        <Link
                            key={p}
                            href={`${basePath}?page=${p}`}
                            className="w-9 h-9 flex items-center justify-center rounded-lg bg-white dark:bg-white/5 border border-nordic-dark/10 dark:border-white/10 text-sm text-nordic-dark dark:text-white hover:border-mosque hover:text-mosque transition-all"
                        >
                            {p}
                        </Link>
                    );
                })}
            </div>

            {/* Next */}
            {hasNext ? (
                <Link
                    href={`${basePath}?page=${nextPage}`}
                    className="flex items-center gap-1 px-4 py-2 rounded-lg bg-white dark:bg-white/5 border border-nordic-dark/10 dark:border-white/10 text-sm font-medium text-nordic-dark dark:text-white hover:border-mosque hover:text-mosque dark:hover:text-mosque transition-all"
                >
                    Next
                    <span className="material-icons text-sm">chevron_right</span>
                </Link>
            ) : (
                <span className="flex items-center gap-1 px-4 py-2 rounded-lg bg-white/50 dark:bg-white/5 border border-nordic-dark/5 text-sm font-medium text-nordic-muted cursor-not-allowed select-none opacity-50">
                    Next
                    <span className="material-icons text-sm">chevron_right</span>
                </span>
            )}
        </nav>
    );
}
