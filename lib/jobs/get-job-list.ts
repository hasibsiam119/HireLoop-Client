import { getJobs } from "@/lib/api/jobs"
import { normalizeJob } from "@/lib/jobs/normalize"
import type { JobListItem } from "@/lib/types/jobs"

export const getJobList = async (query = ""): Promise<JobListItem[]> => {
    try {
        const data = await getJobs(query)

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
