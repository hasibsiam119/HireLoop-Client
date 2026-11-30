"use client"

import { useState } from "react"

import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"

const sortOptions = ["Most Recent", "Highest Salary", "Deadline Soon"] as const

export type JobSortProps = {
    value?: string
    onChange?: (value: string) => void
}

export function JobSort({ value = "Most Recent", onChange }: JobSortProps) {
    const [sort, setSort] = useState(value)

    const handleChange = (next: string | null) => {
        const option = next ?? value
        setSort(option)
        onChange?.(option)
    }

    return (
        <div className="flex shrink-0 items-center gap-2">
            <span className="hidden text-xs text-neutral-500 sm:inline">
                Sort By
            </span>
            <Select value={sort} onValueChange={handleChange}>
                <SelectTrigger
                    size="sm"
                    className="h-8 w-36 border-white/10 bg-[#101010] text-xs text-neutral-300"
                >
                    <SelectValue />
                </SelectTrigger>
                <SelectContent className="border border-white/10 bg-[#101010] text-neutral-200">
                    {sortOptions.map((option) => (
                        <SelectItem
                            key={option}
                            value={option}
                            className="focus:bg-white/5 focus:text-white"
                        >
                            {option}
                        </SelectItem>
                    ))}
                </SelectContent>
            </Select>
        </div>
    )
}
