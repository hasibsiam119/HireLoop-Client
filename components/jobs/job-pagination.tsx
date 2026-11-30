import { ChevronLeft, ChevronRight } from "lucide-react"

import { cn } from "@/lib/utils"

const pageButtonClass =
    "inline-flex size-8 items-center justify-center rounded-md text-sm font-medium text-neutral-400 transition-colors hover:bg-white/5 hover:text-white focus-visible:ring-2 focus-visible:ring-[#5c53fe]/70 focus-visible:outline-none"

const getPageItems = (totalPages: number) => {
    if (totalPages <= 4) {
        return Array.from({ length: totalPages }, (_, index) => index + 1)
    }

    return [1, 2, 3, "...", totalPages]
}

export function JobPagination({
    currentPage = 1,
    totalPages = 40,
}: {
    currentPage?: number
    totalPages?: number
}) {
    if (totalPages <= 1) return null

    return (
        <nav
            aria-label="Job results pagination"
            className="flex items-center justify-center gap-1.5 pt-2"
        >
            <button type="button" aria-label="Previous page" className={pageButtonClass}>
                <ChevronLeft className="size-4" />
            </button>

            {getPageItems(totalPages).map((page) =>
                page === "..." ? (
                    <span
                        key="ellipsis"
                        className="inline-flex size-8 items-center justify-center text-sm text-neutral-600"
                    >
                        ...
                    </span>
                ) : (
                    <button
                        key={page}
                        type="button"
                        aria-current={page === currentPage ? "page" : undefined}
                        className={cn(
                            pageButtonClass,
                            page === currentPage &&
                                "bg-white text-[#010103] hover:bg-white hover:text-[#010103]",
                        )}
                    >
                        {page}
                    </button>
                ),
            )}

            <button type="button" aria-label="Next page" className={pageButtonClass}>
                <ChevronRight className="size-4" />
            </button>
        </nav>
    )
}
