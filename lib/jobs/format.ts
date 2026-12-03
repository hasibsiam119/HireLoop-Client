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

const formatCompactAmount = (value: string) => {
    const amount = Number(value)
    if (!value || Number.isNaN(amount)) return ""

    if (amount >= 1_000) {
        return `$${(amount / 1_000).toLocaleString("en-US", {
            maximumFractionDigits: 1,
        })}k`
    }

    return `$${amount.toLocaleString("en-US")}`
}

// Compact salary range for headline stats, e.g. "$140k - $180k / yr".
export const formatSalaryRange = (
    job: Pick<JobForm, "minSalary" | "maxSalary" | "frequency">,
) => {
    const min = formatCompactAmount(job.minSalary)
    const max = formatCompactAmount(job.maxSalary)

    if (!min && !max) return "Not specified"

    const range = min && max ? `${min} - ${max}` : min || max

    return `${range} ${frequencySuffix[job.frequency] ?? ""}`.trim()
}

export const getLocationLabel = (
    job: Pick<JobForm, "location" | "remote">,
) => {
    const location = job.location.trim()

    if (!location) return job.remote ? "Remote" : "Not specified"

    return job.remote && !/remote/i.test(location)
        ? `${location} (Remote)`
        : location
}

const bulletPrefix = /^\s*(?:[-*•]|\d+[.)])\s*/

// Splits a free-text textarea value into readable bullet points.
export const toBulletList = (value: string) =>
    value
        .split(/\r?\n|[•]/)
        .map((line) => line.replace(bulletPrefix, "").trim())
        .filter(Boolean)
