const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL

export const getJobs = async (query ='') => {
    const res = await fetch(`${BASE_URL}/jobs?${query}`, { cache: "no-store" })

    if (!res.ok) {
        throw new Error(`Failed to fetch jobs: ${res.status}`)
    }

    return res.json()
}

export const getJobById = async (id: string) => {
    const res = await fetch(`${BASE_URL}/jobs/${id}`, { cache: "no-store" })

    if (!res.ok) {
        throw new Error(`Failed to fetch job: ${res.status}`)
    }

    return res.json()
}

export const deleteJob = async (id: string) => {
    const res = await fetch(`${BASE_URL}/jobs/${id}`, { method: "DELETE" })

    if (!res.ok) {
        throw new Error(`Failed to delete job: ${res.status}`)
    }

    return res.json()
}
