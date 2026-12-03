export const JOB_TYPES = [
    "Full-time",
    "Part-time",
    "Contract",
    "Internship",
] as const

export type JobType = (typeof JOB_TYPES)[number]

export const JOB_CATEGORIES = [
    "Engineering & Tech",
    "Design",
    "Product",
    "Marketing",
    "Sales",
    "Operations",
    "Finance",
    "Other",
] as const

export const SALARY_FREQUENCIES = ["Per Hour", "Per Month", "Per Year"] as const

export type JobForm = {
    title: string
    companyName: string
    category: string
    jobType: JobType
    remote: boolean
    location: string
    deadline: string
    minSalary: string
    maxSalary: string
    frequency: string
    responsibilities: string
    qualifications: string
}

export type JobListItem = JobForm & {
    _id: string
    applicants: number
    // Optional fields: the job form does not collect these yet, but richer job
    // documents (or a future backend) can provide them.
    description?: string
    experience?: string
    benefits?: string[]
    companyOverview?: string
    companySize?: string
    companyWebsite?: string
}
