import type { JobForm } from "@/lib/types/jobs"

const frequencySuffix: Record<string, string> = {
    "Per Hour": "/ hr",
    "Per Month": "/ mo",
    "Per Year": "/ yr",
}

export const formatSalary = (
    job: Pick<JobForm, "minSalary" | "maxSalary" | "frequency">,
) => {
    if (!job.minSalary && !job.maxSalary) return "Not specified"

    const min = job.minSalary ? `$${job.minSalary}` : ""
    const max = job.maxSalary ? `$${job.maxSalary}` : ""
    const range = min && max ? `${min} - ${max}` : min || max

    return `${range} ${frequencySuffix[job.frequency] ?? ""}`.trim()
}

export const parseDate = (value: string) => {
    if (!value) return null

    const date = new Date(value)
    return Number.isNaN(date.getTime()) ? null : date
}

export const formatDeadline = (deadline: string) => {
    const date = parseDate(deadline)

    return date
        ? date.toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric",
              timeZone: "UTC",
          })
        : "No deadline"
}

export const getDaysLeft = (deadline: string) => {
    const end = parseDate(deadline)
    if (!end) return null

    const today = new Date()
    const endDay = Date.UTC(
        end.getUTCFullYear(),
        end.getUTCMonth(),
        end.getUTCDate(),
    )
    const todayDay = Date.UTC(
        today.getUTCFullYear(),
        today.getUTCMonth(),
        today.getUTCDate(),
    )

    return Math.round((endDay - todayDay) / 86_400_000)
}
