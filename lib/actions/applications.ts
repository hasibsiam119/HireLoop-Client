import type { JobType } from "@/lib/types/jobs"

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL

export const getapplications = async(query = ""): Promise<Application[]> => {
    const res = await fetch(`${BASE_URL}/applications?${query}`, { cache: "no-store" })

    if (!res.ok) {
        throw new Error(`Failed to fetch applications: ${res.status}`)
    }

    return res.json()
}
export const getapplicationsCount = async(query = ""): Promise<{count:number}> => {
    const res = await fetch(`${BASE_URL}/applications/count?${query}`, { cache: "no-store" })

    if (!res.ok) {
        throw new Error(`Failed to fetch applications: ${res.status}`)
    }

    return res.json()
}

export const APPLICATION_STATUSES = [
    "Applied",
    "Under Review",
    "Shortlisted",
    "Rejected",
    "Offered",
] as const

export type ApplicationStatus = (typeof APPLICATION_STATUSES)[number]

/**
 * Application document saved to the database.
 *
 * The job and applicant fields are snapshotted at apply time so the seeker's
 * "My Applications" table (Job Title, Company, Applied, Status) still renders
 * correctly if the job listing is later edited or removed.
 */
export type Application = {
    // Job reference + snapshot of the listing shown in "My Applications".
    jobId: string
    jobTitle: string
    companyName: string
    jobType: JobType
    remote: boolean
    location: string

    // Applicant reference + snapshot used by the seeker/recruiter views.
    userId: string
    userName: string
    email: string

    // Optional application attachments.
    resumeUrl?: string
    coverLetter?: string

    // Lifecycle fields.
    status: ApplicationStatus
    appliedAt: string
}

/** Payload accepted from the apply UI; status and date are added before saving. */
export type NewApplication = Omit<Application, "status" | "appliedAt">

export type ApplicationResponse = {
    insertedId?: string
    [key: string]: unknown
}

export async function ApplyToAJob(
    data: NewApplication,
): Promise<ApplicationResponse> {
    const application: Application = {
        ...data,
        status: "Applied",
        appliedAt: new Date().toISOString(),
    }

    const res = await fetch(`${BASE_URL}/applications`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(application),
    })

    if (!res.ok) {
        throw new Error(`Failed to submit application: ${res.status}`)
    }

    return res.json()
}
