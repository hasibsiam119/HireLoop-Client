import type { JobForm, JobListItem } from "@/lib/types/jobs"

export const normalizeJob = (
    job: Record<string, unknown>,
    index: number,
): JobListItem => ({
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
