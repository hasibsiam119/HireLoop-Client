"use client"

import { Search } from "lucide-react"
import { useRouter } from "next/navigation"

export type JobSearchProps = {
    defaultValue?: string
    onSearch?: (query: string) => void
}

export function JobSearch({ defaultValue = "", onSearch }: JobSearchProps) {
    const router = useRouter()
    const handleSearch = (e: React.FormEvent<HTMLFormElement>)=>{
        e.preventDefault()
        const formData = new FormData(e.currentTarget)
        const data = Object.fromEntries(formData.entries())
        const search = data.searchField
        
        const params = new URLSearchParams()
        params.set('search',search as string)
        router.push(`/browse-jobs?${params.toString()}`)
    }
    return (
        <form
            role="search"
            onSubmit={handleSearch}
            className="rounded-xl border border-white/10 bg-[#0b0b0d] p-2"
        >
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                <div className="flex flex-1 items-center gap-3 px-3">
                    <Search
                        className="size-4 shrink-0 text-neutral-500"
                        aria-hidden="true"
                    />
                    <input
                        type="search"
                        name="searchField"
                        defaultValue={defaultValue}
                        placeholder="Search by job title, keywords..."
                        aria-label="Search by job title, keywords"
                        className="h-10 w-full min-w-0 bg-transparent text-sm text-white placeholder:text-neutral-500 focus:outline-none"
                    />
                </div>
                <button
                    type="submit"
                    className="h-10 shrink-0 rounded-lg bg-white px-5 text-sm font-medium text-[#010103] transition-colors hover:bg-neutral-200 focus-visible:ring-2 focus-visible:ring-[#5c53fe]/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#010103] focus-visible:outline-none"
                >
                    Search Jobs
                </button>
            </div>
        </form>
    )
}
