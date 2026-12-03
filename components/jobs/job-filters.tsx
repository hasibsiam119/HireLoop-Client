"use client"

import { useState } from "react"

import { Checkbox } from "@/components/ui/checkbox"
import { JOB_CATEGORIES, JOB_TYPES } from "@/lib/types/jobs"
import { useRouter } from "next/navigation"

const compactNumber = new Intl.NumberFormat("en-US", {
    notation: "compact",
    maximumFractionDigits: 1,
})

export type JobFiltersProps = {
    jobTypeCounts: Record<string, number>
    categoryCounts: Record<string, number>
    remoteCount: number
    onJobTypeChange?: (jobType: string | null) => void
    onCategoryChange?: (category: string | null) => void
    onRemoteChange?: (remoteOnly: boolean) => void
}

function FilterGroup({
    title,
    name,
    options,
    counts,
    selected,
    onSelect,
}: {
    title: string
    name: string
    options: readonly string[]
    counts: Record<string, number>
    selected: string | null
    onSelect: (value: string | null) => void
}) {
    return (
        <div className="space-y-3">
            <p className="text-xs font-medium tracking-wide text-neutral-500 uppercase">
                {title}
            </p>
            {options.map((option) => {
                const id = `${name}-${option}`

                return (
                    <div
                        key={option}
                        className="flex items-center justify-between gap-2"
                    >
                        <div className="flex min-w-0 items-center gap-2.5">
                            <input
                                type="radio"
                                id={id}
                                name={name}
                                value={option}
                                checked={selected === option}
                                onChange={() => onSelect(option)}
                                onClick={() => {
                                    if (selected === option) onSelect(null)
                                }}
                                className="size-4 shrink-0 cursor-pointer accent-[#5c53fe] [color-scheme:dark]"
                            />
                            <label
                                htmlFor={id}
                                className="cursor-pointer truncate text-sm text-neutral-300"
                            >
                                {option}
                            </label>
                        </div>
                        <span className="shrink-0 text-xs text-neutral-500">
                            {compactNumber.format(counts[option] ?? 0)}
                        </span>
                    </div>
                )
            })}
        </div>
    )
}

export function JobFilters({
    jobTypeCounts,
    categoryCounts,
    remoteCount,
    onJobTypeChange,
    onCategoryChange,
    onRemoteChange,
}: JobFiltersProps) {
    const [jobType, setJobType] = useState<string | null>(null)
    const [category, setCategory] = useState<string | null>(null)
    const [remoteOnly, setRemoteOnly] = useState(false)

    const router = useRouter()

    const updateUrl = (name: string, value: string | null) => {
        const params = new URLSearchParams(window.location.search)

        if (value) {
            params.set(name, value)
        } else {
            params.delete(name)
        }

        router.push(`/browse-jobs?${params.toString()}`)
    }

    const handleJobTypeChange = (value: string | null) => {
        setJobType(value)
        onJobTypeChange?.(value)
        updateUrl("jobType", value)
    }

    const handleCategoryChange = (value: string | null) => {
        setCategory(value)
        onCategoryChange?.(value)
        updateUrl("category", value)
    }

    const handleRemoteChange = (checked: boolean) => {
        setRemoteOnly(checked)
        onRemoteChange?.(checked)
        updateUrl("isRemote", checked ? "true" : null)
    }
 
    return (
        <div className="rounded-xl border border-white/10 bg-[#0b0b0d] p-4">
            <h2 className="text-sm font-semibold text-white">Filters</h2>

            <div className="mt-5">
                <FilterGroup
                    title="Job Type"
                    name="jobType"
                    options={JOB_TYPES}
                    counts={jobTypeCounts}
                    selected={jobType}
                    onSelect={handleJobTypeChange}
                />
            </div>

            <div className="my-5 h-px bg-white/5" />

            <FilterGroup
                title="Category"
                name="category"
                options={JOB_CATEGORIES}
                counts={categoryCounts}
                selected={category}
                onSelect={handleCategoryChange}
            />

            <div className="my-5 h-px bg-white/5" />

            <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                    <Checkbox
                        id="remote-only"
                        name='isRemote'
                        checked={remoteOnly}
                        onCheckedChange={handleRemoteChange}
                    />
                    <label
                        htmlFor="remote-only"
                        className="cursor-pointer text-sm text-neutral-300"
                    >
                        Remote only
                    </label>
                </div>
                <span className="text-xs text-neutral-500">
                    {compactNumber.format(remoteCount)}
                </span>
            </div>
        </div>
    )
}
