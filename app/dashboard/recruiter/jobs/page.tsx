import Link from "next/link"
import { Briefcase, ChevronRight, Plus } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { getJobs } from "@/lib/api/jobs"
import type { JobForm, JobListItem } from "@/lib/types/jobs"
import { JobsTable } from "./jobs-table"

const normalizeJob = (job: Record<string, unknown>, index: number): JobListItem => ({
    _id: String(job._id ?? job.id ?? index),
    title: String(job.title ?? ""),
    companyName: String(job.companyName ?? ""),
    category: String(job.category ?? ""),
    jobType: (job.jobType as JobForm["jobType"]) || "Full-time",
    remote: Boolean(job.remote),
    location: String(job.location ?? ""),
    deadline: String(job.deadline ?? ""),
    minSalary: String(job.minSalary ?? ""),
    maxSalary: String(job.maxSalary ?? ""),
    frequency: String(job.frequency ?? ""),
    responsibilities: String(job.responsibilities ?? ""),
    qualifications: String(job.qualifications ?? ""),
    applicants: Number(job.applicants) || 0,
})

const getJobList = async (): Promise<JobListItem[]> => {
    try {
        const data = await getJobs()

        if (!Array.isArray(data)) return []

        return data
            .filter((job) => job && typeof job === "object")
            .map((job, index) => normalizeJob(job, index))
            .filter((job) => job.title)
    } catch (error) {
        console.error("Failed to load jobs:", error)
        return []
    }
}

const ManageJobsPage = async () => {
    const jobs = await getJobList()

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
                <Link
                    href="/dashboard/recruiter/jobs/new"
                    className={buttonVariants({
                        className: "h-10 gap-2 bg-[#5c53fe] px-5 text-white hover:bg-[#6d66ff]",
                    })}
                >
                    <Plus className="size-4" />
                    Post a New Job
                </Link>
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
                <JobsTable jobs={jobs} />
            )}
        </div>
    )
}

export default ManageJobsPage
