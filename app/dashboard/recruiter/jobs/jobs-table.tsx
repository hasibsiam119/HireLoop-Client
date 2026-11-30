"use client"

import { useState } from "react"
import {
    Briefcase,
    Building2,
    Code2,
    MapPin,
    Megaphone,
    MoreVertical,
    Package,
    Palette,
    Pencil,
    Settings2,
    Trash2,
    TrendingUp,
    Users,
    Wallet,
    type LucideIcon,
} from "lucide-react"
import { toast } from "react-toastify"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { cn } from "@/lib/utils"
import { deleteJob } from "@/lib/api/jobs"
import type { JobListItem } from "@/lib/types/jobs"

export type { JobListItem } from "@/lib/types/jobs"

const categoryConfig: Record<string, { icon: LucideIcon; className: string }> = {
    "Engineering & Tech": { icon: Code2, className: "bg-[#5c53fe]/15 text-[#a5a0ff]" },
    Design: { icon: Palette, className: "bg-orange-500/15 text-orange-400" },
    Product: { icon: Package, className: "bg-sky-500/15 text-sky-400" },
    Marketing: { icon: Megaphone, className: "bg-pink-500/15 text-pink-400" },
    Sales: { icon: TrendingUp, className: "bg-emerald-500/15 text-emerald-400" },
    Operations: { icon: Settings2, className: "bg-neutral-500/15 text-neutral-300" },
    Finance: { icon: Wallet, className: "bg-teal-500/15 text-teal-400" },
}

const fallbackCategory = { icon: Briefcase, className: "bg-white/10 text-neutral-300" }

const frequencySuffix: Record<string, string> = {
    "Per Hour": "/ hr",
    "Per Month": "/ mo",
    "Per Year": "/ yr",
}

const formatSalary = (job: JobListItem) => {
    if (!job.minSalary && !job.maxSalary) return "Not specified"

    const min = job.minSalary ? `$${job.minSalary}` : ""
    const max = job.maxSalary ? `$${job.maxSalary}` : ""
    const range = min && max ? `${min} - ${max}` : min || max

    return `${range} ${frequencySuffix[job.frequency] ?? ""}`.trim()
}

const parseDate = (value: string) => {
    if (!value) return null

    const date = new Date(value)
    return Number.isNaN(date.getTime()) ? null : date
}

const formatDeadline = (deadline: string) => {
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

const getDaysLeft = (deadline: string) => {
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

function JobIcon({ category }: { category: string }) {
    const { icon: Icon, className } = categoryConfig[category] ?? fallbackCategory

    return (
        <span
            className={cn(
                "flex size-9 shrink-0 items-center justify-center rounded-lg",
                className,
            )}
        >
            <Icon className="size-4" />
        </span>
    )
}

function StatusBadge({ deadline }: { deadline: string }) {
    const daysLeft = getDaysLeft(deadline)
    const expired = daysLeft !== null && daysLeft < 0

    return (
        <Badge
            variant="outline"
            className={cn(
                "gap-1.5 border-0 px-2",
                expired
                    ? "bg-amber-500/10 text-amber-400"
                    : "bg-emerald-500/10 text-emerald-400",
            )}
        >
            <span
                className={cn(
                    "size-1.5 rounded-full",
                    expired ? "bg-amber-400" : "bg-emerald-400",
                )}
            />
            {expired ? "Expired" : "Active"}
        </Badge>
    )
}

function DeadlineCell({ deadline }: { deadline: string }) {
    const daysLeft = getDaysLeft(deadline)

    return (
        <div>
            <p className="text-sm text-neutral-300">{formatDeadline(deadline)}</p>
            <p className="text-xs text-neutral-500">
                {daysLeft === null
                    ? "Open until filled"
                    : daysLeft === 0
                      ? "Closes today"
                      : daysLeft > 0
                        ? `${daysLeft} days left`
                        : "Expired"}
            </p>
        </div>
    )
}

function JobIdentity({ job }: { job: JobListItem }) {
    return (
        <div className="flex items-center gap-3">
            <JobIcon category={job.category} />
            <div>
                <p className="text-sm font-medium text-white">{job.title}</p>
                <p className="text-xs text-neutral-500">{job.category}</p>
            </div>
        </div>
    )
}

function JobCompany({ job }: { job: JobListItem }) {
    return (
        <div className="space-y-1">
            <p className="flex items-center gap-1.5 text-sm text-neutral-300">
                <Building2 className="size-3.5 text-neutral-500" />
                {job.companyName}
            </p>
            <p className="flex items-center gap-1.5 text-xs text-neutral-500">
                <MapPin className="size-3.5" />
                {job.location || "Not specified"}
            </p>
        </div>
    )
}

function JobActions({
    job,
    variant,
    onEdit,
    onDelete,
    onMore,
}: {
    job: JobListItem
    variant: "desktop" | "mobile"
    onEdit: (job: JobListItem) => void
    onDelete: (job: JobListItem) => void
    onMore: (job: JobListItem) => void
}) {
    const isMobile = variant === "mobile"

    return (
        <div
            className={cn(
                "flex items-center gap-1",
                isMobile ? "border-t border-white/5 pt-3" : "justify-end",
            )}
        >
            <Button
                variant="outline"
                size="sm"
                onClick={() => onEdit(job)}
                className={cn(
                    "h-8 gap-1.5 border-[#5c53fe]/40 bg-[#5c53fe]/10 text-[#c7c3ff] hover:bg-[#5c53fe]/20 hover:text-white",
                    isMobile && "flex-1",
                )}
            >
                <Pencil className="size-3.5" />
                Edit
            </Button>
            <Button
                variant="ghost"
                size="icon-sm"
                aria-label={`Delete ${job.title}`}
                onClick={() => onDelete(job)}
                className="text-neutral-500 hover:bg-red-500/10 hover:text-red-400"
            >
                <Trash2 className="size-4" />
            </Button>
            <Button
                variant="ghost"
                size="icon-sm"
                aria-label={`More actions for ${job.title}`}
                onClick={() => onMore(job)}
                className="text-neutral-500 hover:bg-white/5 hover:text-neutral-200"
            >
                <MoreVertical className="size-4" />
            </Button>
        </div>
    )
}

export function JobsTable({ jobs: initialJobs }: { jobs: JobListItem[] }) {
    const [jobs, setJobs] = useState<JobListItem[]>(initialJobs)

    const handleEdit = (job: JobListItem) => {
        toast.info(`Editing "${job.title}" is coming soon`)
    }
    
    const handleDelete = async (job: JobListItem) => {
        try {
            const res = await deleteJob(job._id)
            if (res?.deletedCount) {
                setJobs((current) =>
                    current.filter((item) => item._id !== job._id),
                )
                toast.success("Job deleted")
            } else {
                toast.error("Failed to delete job")
            }
        } catch {
            toast.error("Failed to delete job")
        }
    }

    const handleMore = (job: JobListItem) => {
        toast.info(`More actions for "${job.title}" are coming soon`)
    }

    return (
        <>
            {/* Desktop table */}
            <Card className="hidden overflow-hidden border border-white/10 bg-[#0b0b0d] py-0 ring-0 lg:block">
                <Table className="min-w-[1100px]">
                    <TableHeader>
                        <TableRow className="border-white/10 hover:bg-transparent">
                            {[
                                "Job Title & Dept",
                                "Company & Location",
                                "Type",
                                "Compensation",
                                "Applicants",
                                "Status",
                                "Deadline",
                                "Actions",
                            ].map((heading) => (
                                <TableHead
                                    key={heading}
                                    className={cn(
                                        "h-11 px-4 text-[11px] font-medium tracking-wide text-neutral-500 uppercase",
                                        heading === "Actions" && "text-right",
                                    )}
                                >
                                    {heading}
                                </TableHead>
                            ))}
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {jobs.map((job) => (
                            <TableRow
                                key={job._id}
                                className="border-white/5 hover:bg-white/[0.03]"
                            >
                                <TableCell className="px-4 py-4">
                                    <JobIdentity job={job} />
                                </TableCell>
                                <TableCell className="px-4 py-4">
                                    <JobCompany job={job} />
                                </TableCell>
                                <TableCell className="px-4 py-4 text-sm text-neutral-300">
                                    {job.jobType}
                                </TableCell>
                                <TableCell className="px-4 py-4 text-sm text-neutral-300">
                                    {formatSalary(job)}
                                </TableCell>
                                <TableCell className="px-4 py-4">
                                    <span className="flex items-center gap-1.5 text-sm text-neutral-300">
                                        <Users className="size-4 text-neutral-500" />
                                        {job.applicants} Candidates
                                    </span>
                                </TableCell>
                                <TableCell className="px-4 py-4">
                                    <StatusBadge deadline={job.deadline} />
                                </TableCell>
                                <TableCell className="px-4 py-4">
                                    <DeadlineCell deadline={job.deadline} />
                                </TableCell>
                                <TableCell className="px-4 py-4">
                                    <JobActions
                                        job={job}
                                        variant="desktop"
                                        onEdit={handleEdit}
                                        onDelete={handleDelete}
                                        onMore={handleMore}
                                    />
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </Card>

            {/* Mobile / tablet cards */}
            <div className="space-y-3 lg:hidden">
                {jobs.map((job) => (
                    <Card
                        key={job._id}
                        className="border border-white/10 bg-[#0b0b0d] ring-0"
                    >
                        <CardContent className="space-y-4">
                            <div className="flex items-start justify-between gap-3">
                                <JobIdentity job={job} />
                                <StatusBadge deadline={job.deadline} />
                            </div>

                            <JobCompany job={job} />

                            <div className="grid grid-cols-2 gap-3 border-t border-white/5 pt-3 text-sm">
                                <div>
                                    <p className="text-[11px] tracking-wide text-neutral-500 uppercase">
                                        Type
                                    </p>
                                    <p className="text-neutral-300">{job.jobType}</p>
                                </div>
                                <div>
                                    <p className="text-[11px] tracking-wide text-neutral-500 uppercase">
                                        Compensation
                                    </p>
                                    <p className="text-neutral-300">
                                        {formatSalary(job)}
                                    </p>
                                </div>
                                <div>
                                    <p className="text-[11px] tracking-wide text-neutral-500 uppercase">
                                        Applicants
                                    </p>
                                    <p className="flex items-center gap-1.5 text-neutral-300">
                                        <Users className="size-4 text-neutral-500" />
                                        {job.applicants}
                                    </p>
                                </div>
                                <div>
                                    <p className="text-[11px] tracking-wide text-neutral-500 uppercase">
                                        Deadline
                                    </p>
                                    <DeadlineCell deadline={job.deadline} />
                                </div>
                            </div>

                            <JobActions
                                job={job}
                                variant="mobile"
                                onEdit={handleEdit}
                                onDelete={handleDelete}
                                onMore={handleMore}
                            />
                        </CardContent>
                    </Card>
                ))}
            </div>
        </>
    )
}
