// import { cache } from "react"

// import { getJobs } from "@/lib/api/jobs"
// import { normalizeJob } from "@/lib/jobs/normalize"
// import type { JobListItem } from "@/lib/types/jobs"

// // The API only exposes a list endpoint, so the detail page looks the job up
// // from the list. `cache` dedupes the call between generateMetadata and the page.
// export const getJobById = cache(async (id: string): Promise<JobListItem | null> => {
//     try {
//         const data = await getJobs()

//         if (!Array.isArray(data)) return null

//         const index = data.findIndex((job) => {
//             if (!job || typeof job !== "object") return false

//             const record = job as Record<string, unknown>
//             return String(record._id ?? record.id ?? "") === id
//         })

//         if (index === -1) return null

//         return normalizeJob(data[index], index)
//     } catch (error) {
//         console.error(`Failed to load job ${id}:`, error)
//         return null
//     }
// })
