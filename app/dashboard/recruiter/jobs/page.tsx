"use client"

import { useState } from "react"
import Link from "next/link"
import {
    Briefcase,
    Building2,
    ChevronRight,
    Code2,
    MapPin,
    Megaphone,
    MoreVertical,
    Package,
    Palette,
    Pencil,
    Plus,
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
import type { JobForm } from "./new/page"

type JobListItem = JobForm & {
    _id: string
    applicants: number
}

const toDateInputValue = (date: Date) => {
    const month = String(date.getMonth() + 1).padStart(2, "0")
    const day = String(date.getDate()).padStart(2, "0")
    return `${date.getFullYear()}-${month}-${day}`
}

const daysFromNow = (days: number) => {
    const date = new Date()
    date.setDate(date.getDate() + days)
    return toDateInputValue(date)
}

const initialJobs: JobListItem[] = [
    {
        _id: "job-1",
        title: "Frontend Developer",
        companyName: "HireFlow Network",
        category: "Engineering & Tech",
        jobType: "Full-time",
        remote: true,
        location: "New York, USA",
        deadline: daysFromNow(20),
        minSalary: "25",
        maxSalary: "40",
        frequency: "Per Hour",
        responsibilities: "",
        qualifications: "",
        applicants: 34,
    },
    {
        _id: "job-2",
        title: "Senior Product Designer",
        companyName: "HireFlow Labs",
        category: "Design",
        jobType: "Full-time",
        remote: true,
        location: "London, UK (hybrid)",
        deadline: daysFromNow(14),
        minSalary: "8500",
        maxSalary: "11000",
        frequency: "Per Month",
        responsibilities: "",
        qualifications: "",
        applicants: 19,
    },
    {
        _id: "job-3",
        title: "DevOps Specialist",
        companyName: "HireFlow Platform",
        category: "Engineering & Tech",
        jobType: "Full-time",
        remote: true,
        location: "Berlin, Germany",
        deadline: daysFromNow(45),
        minSalary: "4500",
        maxSalary: "6200",
        frequency: "Per Month",
        responsibilities: "",
        qualifications: "",
        applicants: 12,
    },
    {
        _id: "job-4",
        title: "Product Marketing Lead",
        companyName: "HireFlow Network",
        category: "Marketing",
        jobType: "Full-time",
        remote: false,
        location: "Remote (US)",
        deadline: daysFromNow(90),
        minSalary: "8500",
        maxSalary: "11000",
        frequency: "Per Month",
        responsibilities: "",
        qualifications: "",
        applicants: 27,
    },
    {
        _id: "job-5",
        title: "QA Automation Engineer",
        companyName: "HireFlow Platform",
        category: "Engineering & Tech",
        jobType: "Part-time",
        remote: true,
        location: "Austin, United States",
        deadline: daysFromNow(130),
        minSalary: "35",
        maxSalary: "50",
        frequency: "Per Hour",
        responsibilities: "",
        qualifications: "",
        applicants: 8,
    },
    {
        _id: "job-6",
        title: "Growth Marketer",
        companyName: "HireFlow Network",
        category: "Marketing",
        jobType: "Internship",
        remote: false,
        location: "New York, USA",
        deadline: daysFromNow(-3),
        minSalary: "20",
        maxSalary: "25",
        frequency: "Per Hour",
        responsibilities: "",
        qualifications: "",
        applicants: 5,
    },
]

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

const formatDeadline = (deadline: string) =>
    deadline
        ? new Date(`${deadline}T00:00:00`).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric",
          })
        : "No deadline"

const getDaysLeft = (deadline: string) => {
    if (!deadline) return null

    const today = new Date()
    today.setHours(0, 0, 0, 0)

    const end = new Date(`${deadline}T00:00:00`)
    return Math.ceil((end.getTime() - today.getTime()) / 86_400_000)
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

const ManageJobsPage = () => {
    const [jobs, setJobs] = useState<JobListItem[]>(initialJobs)

    const handleEdit = (job: JobListItem) => {
        toast.info(`Editing "${job.title}" is coming soon`)
    }

    const handleDelete = (job: JobListItem) => {
        setJobs((current) => current.filter((item) => item._id !== job._id))
        toast.success(`"${job.title}" was deleted`)
    }

    const handleMore = (job: JobListItem) => {
        toast.info(`More actions for "${job.title}" are coming soon`)
    }

    return (
        <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
            <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div>
                    <div className="flex items-center gap-1.5 text-xs text-neutral-500">
                        <span>Manage Jobs</span>
                        <ChevronRight className="size-3.5" />
                        <span>Job Listings & Postings</span>
                    </div>
                    <h1 className="mt-2 text-2xl font-semibold text-white">
                        Manage Job Posts
                    </h1>
                    <p className="mt-1 text-sm text-neutral-400">
                        Review live listings, monitor applicants, and update job details
                        across your organization.
                    </p>
                </div>
                <Button
                    render={<Link href="/dashboard/recruiter/jobs/new" />}
                    className="h-10 gap-2 bg-[#5c53fe] px-5 text-white hover:bg-[#6d66ff]"
                >
                    <Plus className="size-4" />
                    Post a New Job
                </Button>
            </div>

            {jobs.length === 0 ? (
                <Card className="border border-white/10 bg-[#0b0b0d] ring-0">
                    <CardContent className="flex flex-col items-center gap-2 py-16 text-center">
                        <Briefcase className="size-8 text-neutral-600" />
                        <p className="text-sm font-medium text-white">No job posts yet</p>
                        <p className="text-xs text-neutral-500">
                            Create your first listing to start receiving applications.
                        </p>
                    </CardContent>
                </Card>
            ) : (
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
                                            <div className="flex items-center gap-3">
                                                <JobIcon category={job.category} />
                                                <div>
                                                    <p className="text-sm font-medium text-white">
                                                        {job.title}
                                                    </p>
                                                    <p className="text-xs text-neutral-500">
                                                        {job.category}
                                                    </p>
                                                </div>
                                            </div>
                                        </TableCell>
                                        <TableCell className="px-4 py-4">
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
                                            <div className="flex items-center justify-end gap-1">
                                                <Button
                                                    variant="outline"
                                                    size="sm"
                                                    onClick={() => handleEdit(job)}
                                                    className="h-8 gap-1.5 border-[#5c53fe]/40 bg-[#5c53fe]/10 text-[#c7c3ff] hover:bg-[#5c53fe]/20 hover:text-white"
                                                >
                                                    <Pencil className="size-3.5" />
                                                    Edit
                                                </Button>
                                                <Button
                                                    variant="ghost"
                                                    size="icon-sm"
                                                    aria-label={`Delete ${job.title}`}
                                                    onClick={() => handleDelete(job)}
                                                    className="text-neutral-500 hover:bg-red-500/10 hover:text-red-400"
                                                >
                                                    <Trash2 className="size-4" />
                                                </Button>
                                                <Button
                                                    variant="ghost"
                                                    size="icon-sm"
                                                    aria-label={`More actions for ${job.title}`}
                                                    onClick={() => handleMore(job)}
                                                    className="text-neutral-500 hover:bg-white/5 hover:text-neutral-200"
                                                >
                                                    <MoreVertical className="size-4" />
                                                </Button>
                                            </div>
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
                                        <div className="flex items-center gap-3">
                                            <JobIcon category={job.category} />
                                            <div>
                                                <p className="text-sm font-medium text-white">
                                                    {job.title}
                                                </p>
                                                <p className="text-xs text-neutral-500">
                                                    {job.category}
                                                </p>
                                            </div>
                                        </div>
                                        <StatusBadge deadline={job.deadline} />
                                    </div>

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

                                    <div className="flex items-center gap-1 border-t border-white/5 pt-3">
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={() => handleEdit(job)}
                                            className="h-8 flex-1 gap-1.5 border-[#5c53fe]/40 bg-[#5c53fe]/10 text-[#c7c3ff] hover:bg-[#5c53fe]/20 hover:text-white"
                                        >
                                            <Pencil className="size-3.5" />
                                            Edit
                                        </Button>
                                        <Button
                                            variant="ghost"
                                            size="icon-sm"
                                            aria-label={`Delete ${job.title}`}
                                            onClick={() => handleDelete(job)}
                                            className="text-neutral-500 hover:bg-red-500/10 hover:text-red-400"
                                        >
                                            <Trash2 className="size-4" />
                                        </Button>
                                        <Button
                                            variant="ghost"
                                            size="icon-sm"
                                            aria-label={`More actions for ${job.title}`}
                                            onClick={() => handleMore(job)}
                                            className="text-neutral-500 hover:bg-white/5 hover:text-neutral-200"
                                        >
                                            <MoreVertical className="size-4" />
                                        </Button>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </>
            )}
        </div>
    )
}

export default ManageJobsPage
